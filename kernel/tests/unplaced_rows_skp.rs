// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! K1 to K5 of `COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md` (section 4): the
//! unplaced rows of a file through `SkpHost::viewport_query`, a ticket and a real socket (ADR-038).
//!
//! The fixtures are the writer's own `GeometryMode::RowsWithBounds`. File A holds six rows: ids 0
//! and 5 are placed, ids 1, 2 and 4 are unplaced and decode (a missing box, a box out of order),
//! and id 3 is unplaced and refused by the decoder. File B holds six placed rows.
//!
//! The only timing is [`RECV_DEADLINE`], a liveness bound: a stream that never ends is a named
//! failure rather than a hang. Nothing is measured.

mod watch_support;

use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::{Duration, Instant};

use arrow::array::UInt64Array;
use futures_util::{SinkExt, StreamExt};
use spatial_data_plane::server::DataPlaneConfig;
use spatial_data_plane::session::SUBPROTOCOL;
use spatial_data_plane::{wire, RunningDataPlane, MAX_INFLIGHT_BATCHES};
use spatial_engine::fixture::{write_geoparquet, FixtureSpec, GeometryMode, E_LO, N_LO};
use spatial_engine::wkb::encode_polygon;
use spatial_engine::EngineError;
use spatial_kernel::skp::{error_of, session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::{Catalog, EngineSourceFactory, OPERATION};
use spatial_skp::v0::{
    Bbox, CancelRequest, CancelState, DatasetHandle, DecU64, HexF64, SessionRef,
    ViewportQueryRequest, SKP_VERSION,
};
use tokio_tungstenite::tungstenite::client::IntoClientRequest;
use tokio_tungstenite::tungstenite::Message;

const RECV_DEADLINE: Duration = Duration::from_secs(60);
const NAN: f64 = f64::NAN;

type Client =
    tokio_tungstenite::WebSocketStream<tokio_tungstenite::MaybeTlsStream<tokio::net::TcpStream>>;

/// One fixture row: its WKB and the four stored bounds `[xmin, ymin, xmax, ymax]`.
type Row = (Vec<u8>, [f64; 4]);

fn square(i: usize) -> (Vec<u8>, [f64; 4]) {
    let (x, y) = (E_LO + 10.0 * i as f64, N_LO);
    let ring = vec![
        [x, y],
        [x + 1.0, y],
        [x + 1.0, y + 1.0],
        [x, y + 1.0],
        [x, y],
    ];
    (encode_polygon(&[ring]), [x, y, x + 1.0, y + 1.0])
}

fn write_rows(name: &str, rows: Vec<Row>) -> PathBuf {
    let dir = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures");
    std::fs::create_dir_all(&dir).expect("fixture dir");
    let path = dir.join(format!("unplaced-rows-skp-{name}.parquet"));
    write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(rows),
            with_covering_bbox: true,
            ..Default::default()
        },
    )
    .expect("write fixture");
    path
}

/// File A (see the header). Id 3's geometry is 30 bytes the decoder refuses (a byte order of 2).
fn file_a(tag: &str) -> PathBuf {
    let rows = (0..6)
        .map(|i| {
            let (wkb, b) = square(i);
            match i {
                1 | 4 => (wkb, [NAN, b[1], b[2], b[3]]),
                2 => (wkb, [b[2], b[1], b[0], b[3]]),
                3 => (vec![2u8; 30], [NAN; 4]),
                _ => (wkb, b),
            }
        })
        .collect();
    write_rows(&format!("{tag}-a"), rows)
}

/// File B: six placed rows. No row is unplaced.
fn file_b(tag: &str) -> PathBuf {
    write_rows(&format!("{tag}-b"), (0..6).map(square).collect())
}

/// Many unplaced rows, so a reader that grants no credit stops the producer on a full queue.
fn file_many(tag: &str) -> PathBuf {
    let (wkb, _) = square(0);
    write_rows(
        &format!("{tag}-many"),
        (0..80_000).map(|_| (wkb.clone(), [NAN; 4])).collect(),
    )
}

struct Rig {
    host: SkpHost,
    catalog: Arc<Catalog>,
    tickets: Arc<StreamRegistry>,
    handle: DatasetHandle,
}

/// The dataset open in a catalog, with a live generation when `live`.
fn rig(path: &Path, live: bool) -> Rig {
    let handle = DatasetHandle::mint();
    let catalog = Arc::new(Catalog::new());
    catalog
        .open(handle.as_str(), path, None)
        .expect("open dataset");
    let tickets = StreamRegistry::new();
    let host = SkpHost::new(
        catalog.clone(),
        tickets.clone(),
        watch_support::no_watch_arm(),
        session_end_channel().0,
    );
    if live {
        host.generations()
            .mint_for_open(handle.as_str(), SessionRef::mint());
    }
    Rig {
        host,
        catalog,
        tickets,
        handle,
    }
}

fn request(r: &Rig, unplaced_rows: bool) -> ViewportQueryRequest {
    ViewportQueryRequest {
        skp: SKP_VERSION.to_string(),
        dataset: r.handle.clone(),
        bbox: None,
        bbox_crs: None,
        limit: None,
        filter: None,
        columns: None,
        unplaced_rows,
    }
}

async fn connect(dp: &RunningDataPlane) -> Client {
    let mut req = format!("ws://127.0.0.1:{}/stream", dp.addr.port())
        .into_client_request()
        .unwrap();
    req.headers_mut().insert(
        "origin",
        format!("http://127.0.0.1:{}", dp.addr.port())
            .parse()
            .unwrap(),
    );
    req.headers_mut().insert(
        "sec-websocket-protocol",
        format!("{SUBPROTOCOL}, tok.{}", dp.session.token_for_delivery())
            .parse()
            .unwrap(),
    );
    tokio_tungstenite::connect_async(req)
        .await
        .expect("connect")
        .0
}

/// One binary frame, bounded, so a stall is a named failure and not a hang. `None` at a close.
async fn recv_by(c: &mut Client, what: &str) -> Option<Vec<u8>> {
    loop {
        match tokio::time::timeout(RECV_DEADLINE, c.next()).await {
            Ok(Some(Ok(Message::Binary(b)))) => return Some(b.to_vec()),
            Ok(Some(Ok(_))) => {}
            Ok(Some(Err(_))) | Ok(None) => return None,
            Err(_) => panic!("timed out after {RECV_DEADLINE:?} waiting for {what}"),
        }
    }
}

/// Mints the ticket for `req`, serves the data plane, sends START and waits for OPEN. No credit.
async fn start(r: &Rig, req: ViewportQueryRequest) -> (RunningDataPlane, Client, String) {
    let ticket = r
        .host
        .viewport_query(req)
        .expect("viewport_query mints a ticket");
    let dp = spatial_data_plane::serve(DataPlaneConfig {
        factory: Arc::new(EngineSourceFactory::ticket_only(
            r.catalog.clone(),
            r.tickets.clone(),
            r.host.generations(),
        )),
        static_dir: None,
        expected_origin: None,
    })
    .await
    .expect("serve");
    let mut c = connect(&dp).await;
    let frame = wire::frame(
        wire::TAG_START,
        &wire::start_payload(OPERATION, ticket.stream.as_str().as_bytes()),
    );
    c.send(Message::Binary(frame.into())).await.expect("start");
    loop {
        let b = recv_by(&mut c, "TAG_OPEN").await.expect("a frame");
        if b.first() == Some(&wire::TAG_OPEN) {
            break;
        }
    }
    (dp, c, ticket.stream.as_str().to_string())
}

/// What a stream delivered: the ids of its rows, its batch count, the terminal's code and payload.
struct Ended {
    ids: Vec<u64>,
    batches: usize,
    code: u8,
    payload: Vec<u8>,
}

/// Reads frames to the terminal. Granting all the credit first is the caller's act, not this one's.
async fn read_to_end(c: &mut Client) -> Ended {
    let mut ended = Ended {
        ids: vec![],
        batches: 0,
        code: u8::MAX,
        payload: vec![],
    };
    loop {
        let b = recv_by(c, "the terminal")
            .await
            .expect("the stream ended with no terminal");
        let Some(len) = wire::payload_len(&b) else {
            continue;
        };
        let payload = &b[wire::FRAME_PREFIX_LEN..wire::FRAME_PREFIX_LEN + len];
        match b.first() {
            Some(&wire::TAG_BATCH) => {
                ended.batches += 1;
                let rdr =
                    arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(payload), None)
                        .expect("ipc");
                for batch in rdr {
                    let batch = batch.expect("decode");
                    let ids = batch.column_by_name("id").expect("an id column");
                    let ids = ids.as_any().downcast_ref::<UInt64Array>().expect("u64 ids");
                    ended.ids.extend(ids.values().iter().copied());
                }
            }
            Some(&wire::TAG_TERMINAL) => {
                ended.code = payload[0];
                ended.payload = payload.to_vec();
                ended.ids.sort();
                return ended;
            }
            _ => {}
        }
    }
}

async fn grant_all_credit(c: &mut Client) {
    let credit = wire::frame(wire::TAG_CREDIT, &u32::MAX.to_be_bytes());
    c.send(Message::Binary(credit.into()))
        .await
        .expect("credit");
}

/// K2: a query without the member is the stream it was: every row, then the plain completed frame,
/// code 0 with the code alone as its payload. No count rides it.
/// RECORDED MUTATION (M18), observed at commit 291101fb3; one edit, this test run by name, then reverted:
/// `EngineSource::completion` returning a zero completion for a stream that is not counted. Red at
/// `left == right`, left 6: the ordinary stream ended with the counted terminal.
#[tokio::test(flavor = "multi_thread")]
async fn an_ordinary_viewport_query_ends_with_the_plain_completed_frame() {
    let r = rig(&file_b("k2"), true);
    let (dp, mut c, _) = start(&r, request(&r, false)).await;
    grant_all_credit(&mut c).await;
    let ended = read_to_end(&mut c).await;
    assert_eq!(ended.ids, vec![0, 1, 2, 3, 4, 5]);
    assert_eq!(ended.code, wire::TERM_COMPLETED);
    assert_eq!(ended.payload, vec![wire::TERM_COMPLETED]);
    dp.shutdown().await;
}

// ---- what follows needs the member ---------------------------------------------------------

/// Everything from START to the terminal, for one request over one file, all credit granted.
async fn run(path: &Path, limit: Option<u64>) -> Ended {
    let r = rig(path, true);
    let mut req = request(&r, true);
    req.limit = limit.map(DecU64);
    let (dp, mut c, _) = start(&r, req).await;
    grant_all_credit(&mut c).await;
    let ended = read_to_end(&mut c).await;
    dp.shutdown().await;
    ended
}

/// K1: file A delivers its three unplaced rows that decode and ends code 6, counting the one it
/// refused; with a limit of 2 it delivers two and says the limit stopped it; file B, with no
/// unplaced row, ends code 6 with both facts zero and no batch.
/// RECORDED MUTATIONS (M16, M21) of `the_unplaced_rows_and_their_count_arrive_through_a_ticket_and_a_real_socket`, one edit each, this test run by name, then reverted:
/// - M16, the count written little-endian: at commit 291101fb3 this test stayed GREEN, because its expected
///   payload came from `wire::completed_counted_payload`, the function the mutation changes. The test now
///   also compares the payload with the bytes written out in full. Observed again at commit 4f0abd950: red at
///   `left == right`, left [6, 1, 0, 0, 0, 0, 0, 0, 0, 0], right [6, 0, 0, 0, 0, 0, 0, 0, 1, 0].
/// - M21, the outcome not set at the clean end, observed at commit 291101fb3: red at the first assertion ("the
///   placed rows 0 and 5 and the refused 3 are not delivered", left []). The terminal is the failure of
///   the form's 2.5; a plain end (code 0) would have delivered [1, 2, 4] and failed at the code instead
///   (paraphrase: the reason the ids are empty was not read from a log).
#[tokio::test(flavor = "multi_thread")]
async fn the_unplaced_rows_and_their_count_arrive_through_a_ticket_and_a_real_socket() {
    let a = run(&file_a("k1"), None).await;
    assert_eq!(
        a.ids,
        vec![1, 2, 4],
        "the placed rows 0 and 5 and the refused 3 are not delivered"
    );
    assert_eq!(
        a.code,
        wire::TERM_COMPLETED_COUNTED,
        "a clean end of this statement is code 6"
    );
    assert_eq!(a.payload, wire::completed_counted_payload(1, false));
    // The bytes as written, never only as the data plane's own helper writes them: code 6, the
    // count as eight bytes big-endian, then the limit flag.
    assert_eq!(a.payload, vec![6, 0, 0, 0, 0, 0, 0, 0, 1, 0]);

    let limited = run(&file_a("k1-limit"), Some(2)).await;
    assert_eq!(limited.ids, vec![1, 2]);
    assert_eq!(limited.code, wire::TERM_COMPLETED_COUNTED);
    assert_eq!(limited.payload, wire::completed_counted_payload(0, true));
    assert_eq!(limited.payload, vec![6, 0, 0, 0, 0, 0, 0, 0, 0, 1]);

    let none = run(&file_b("k1"), None).await;
    assert_eq!((none.ids.len(), none.batches), (0, 0));
    assert_eq!(
        none.code,
        wire::TERM_COMPLETED_COUNTED,
        "also when both facts are zero"
    );
    assert_eq!(none.payload, wire::completed_counted_payload(0, false));
}

/// The advisor's words of the refusal (ADV-2026-12-22-35 item 3), with the placeholder mark before.
const REFUSAL: &str = "[P6 placeholder] refused: `unplaced_rows` is true and `bbox` is not null. `unplaced_rows` asks for the rows whose stored bounding box is missing, not finite or out of order, and those rows are not chosen by an area. To request them, send `bbox` as null.";

/// K3: the member beside an area is refused by name, with no field, before anything is built, and
/// first among the refusals: with an unknown column and a filter that is not admitted in the same
/// request the answer is this one. A dataset with no live generation is answered as unknown, the
/// check that stands before it. No lease of either class is held after, and a pending ticket would hold one.
/// RECORDED MUTATION (M19), observed at commit 291101fb3; one edit, this test run by name, then reverted:
/// the refusal's condition made `if false && req.unplaced_rows && req.bbox.is_some()`. Red: "refused:
/// ViewportQueryResponse { stream: StreamHandle(...), expires_in_ms: 30000 }", a ticket was minted.
#[test]
fn unplaced_rows_with_an_area_are_refused_by_name_before_any_ticket() {
    let r = rig(&file_b("k3"), true);
    let area = Bbox {
        xmin: HexF64(E_LO),
        ymin: HexF64(N_LO),
        xmax: HexF64(E_LO + 100.0),
        ymax: HexF64(N_LO + 100.0),
    };
    let with_area = |r: &Rig| {
        let mut req = request(r, true);
        req.bbox = Some(area.clone());
        req
    };

    let plain = r.host.viewport_query(with_area(&r)).expect_err("refused");
    assert_eq!(plain.code, "skp.unplaced_rows_with_bbox");
    assert_eq!(plain.message, REFUSAL);
    assert!(plain.fields.is_empty(), "no fields: {:?}", plain.fields);

    // Two other things wrong in the same request: the refusal of the member still comes first.
    let mut also_wrong = with_area(&r);
    also_wrong.columns = Some(vec!["no_such_column".to_string()]);
    also_wrong.filter =
        Some(spatial_skp::v0::Filter::new("this is not ( an expression", "duckdb-expr/0").unwrap());
    let first = r.host.viewport_query(also_wrong).expect_err("refused");
    assert_eq!(
        first.code, "skp.unplaced_rows_with_bbox",
        "message: {}",
        first.message
    );

    // The same request on a dataset that is not live is answered by the check before this one.
    let closed = rig(&file_b("k3-closed"), false);
    let unknown = closed
        .host
        .viewport_query(with_area(&closed))
        .expect_err("refused");
    assert_eq!(unknown.code, "skp.unknown_dataset");

    let ds = r.catalog.get(r.handle.as_str()).expect("open");
    assert_eq!(ds.connections().active_leases(), 0, "no lease was taken");
    // A request with the member and no area is not this refusal.
    r.host.viewport_query(request(&r, true)).expect("a ticket");
}

/// A reader that has granted no credit, a producer parked on its full queue, and the way the
/// stream's owner ends it.
enum Act {
    SkpCancel,
    CancelFrame,
}

/// Starts the many-row stream, waits for the producer to stop on its full queue, and returns what
/// the lease count read then and the end of the stream after the owner's act.
async fn stalled_then(tag: &str, act: Act) -> (usize, Ended, usize, Rig) {
    let r = rig(&file_many(tag), true);
    let (dp, mut c, handle) = start(&r, request(&r, true)).await;
    let state = dp.registry.snapshot().last().cloned().expect("a stream");
    let (mut last, mut stable) = (0, 0u32);
    let end = Instant::now() + RECV_DEADLINE;
    loop {
        assert!(Instant::now() < end, "the producer never reached a plateau");
        tokio::time::sleep(Duration::from_millis(10)).await;
        let now = state.batches_generated();
        if now > 0 && now == last {
            stable += 1;
            if stable >= 50 {
                break;
            }
        } else {
            (last, stable) = (now, 0);
        }
    }
    assert!(
        last as usize >= MAX_INFLIGHT_BATCHES,
        "the producer stopped at {last} batches"
    );
    let ds = r.catalog.get(r.handle.as_str()).expect("open");
    let held = ds.connections().active_leases();
    match act {
        Act::SkpCancel => {
            let out = r.host.cancel(CancelRequest {
                skp: SKP_VERSION.to_string(),
                handle,
            });
            assert_eq!(out.expect("cancel").state, CancelState::Requested);
        }
        Act::CancelFrame => {
            let f = wire::frame(wire::TAG_CANCEL, &[]);
            c.send(Message::Binary(f.into()))
                .await
                .expect("cancel frame");
        }
    }
    let ended = read_to_end(&mut c).await;
    let end = Instant::now() + RECV_DEADLINE;
    while ds.connections().active_leases() != 0 {
        assert!(Instant::now() < end, "the lease was never freed");
        tokio::time::sleep(Duration::from_millis(10)).await;
    }
    dp.shutdown().await;
    (held, ended, ds.connections().active_leases(), r)
}

/// K4: an SKP cancel ends the stream as every ticket's stream ends today, code 2 with the engine's
/// cancelled text; a CANCEL frame ends it code 1. Neither is code 0 or 6, and no count is sent.
#[tokio::test(flavor = "multi_thread")]
async fn cancelling_an_unplaced_rows_ticket_ends_it_cancelled_with_no_count() {
    let (_, ended, _, _r) = stalled_then("k4-skp", Act::SkpCancel).await;
    assert_eq!(ended.code, wire::TERM_PRODUCER_FAILED);
    let prefix = format!("{}:", error_of(&EngineError::Cancelled).code);
    let detail = String::from_utf8_lossy(&ended.payload[1..]).into_owned();
    assert!(
        detail.starts_with(&prefix),
        "the detail begins {prefix:?}: {detail}"
    );
    assert_eq!(ended.batches, 0, "no credit was granted");

    let (_, ended, _, _r) = stalled_then("k4-frame", Act::CancelFrame).await;
    assert_eq!(ended.code, wire::TERM_CANCELLED);
    assert_eq!(ended.batches, 0);
}

/// K5: a reader that gives no credit leaves the stream's connection leased for as long as it does;
/// a cancel frees it.
#[tokio::test(flavor = "multi_thread")]
async fn a_reader_that_gives_no_credit_holds_the_unplaced_rows_lease_and_a_cancel_frees_it() {
    let (held, ended, after, _r) = stalled_then("k5", Act::CancelFrame).await;
    assert_eq!(held, 1, "the stalled stream holds one lease");
    assert_eq!(ended.code, wire::TERM_CANCELLED);
    assert_eq!(after, 0, "the cancel freed it");
}
