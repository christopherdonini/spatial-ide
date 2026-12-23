// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! K1 of `NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md` (section 4):
//! the rows a float filter returns through `SkpHost::viewport_query` and the data plane's source,
//! over a file that holds NaN.
//!
//! The file is the fixture writer's own `AttributeMode::FilterWitness`, written with two rows to a
//! row group. Its `f64` column is `FILTER_WITNESS_F64[id % 7]`, that is 0.1, 2^53 + 1, `f64::MAX`,
//! inf, -inf, NaN, 1e20, and ids start at 0. Ids 4 and 5 therefore share a row group whose
//! statistics read -inf and -inf (the arrow-rs writer leaves NaN out of them). The form's section 4
//! took that shape to lose id 5 on main; in R2 on main it did not (Amendment 5, item 1), so K1 is a
//! guard, green before and after the change. K2 is the test that was red on main: its filter
//! `f64 > 1e20` lost id 12 alone, the NaN row of the row group it shares with 1e20.

mod watch_support;

use std::collections::BTreeSet;
use std::io::Cursor;
use std::path::PathBuf;
use std::sync::Arc;

use arrow::array::UInt64Array;
use spatial_data_plane::transport::{OpenRequest, SourceFactory};
use spatial_engine::fixture::{write_geoparquet, AttributeMode, FixtureSpec, FILTER_WITNESS_F64};
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::{Catalog, EngineSourceFactory, OPERATION};
use spatial_skp::v0::{
    DatasetHandle, Filter, ViewportQueryRequest, FILTER_DIALECT_DUCKDB_EXPR_0, SKP_VERSION,
};

const FEATURES: usize = 14;

/// Writes the two-rows-a-group `FilterWitness` file `file`, opens it in a catalog, mints a ticket for
/// `viewport_query` under the filter `predicate`, redeems it into the data plane's source, drains it
/// and returns every id delivered, in delivery order.
fn delivered_ids(file: &str, predicate: &str) -> Vec<u64> {
    let dir =
        PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures/nan-filter-rows-skp");
    std::fs::create_dir_all(&dir).expect("fixture dir");
    let path = dir.join(file);
    write_geoparquet(
        &path,
        &FixtureSpec {
            features: FEATURES,
            avg_vertices: 8,
            attributes: AttributeMode::FilterWitness,
            row_group_rows: 2,
            ..Default::default()
        },
    )
    .expect("write fixture");

    let handle = DatasetHandle::mint();
    let catalog = Arc::new(Catalog::new());
    catalog
        .open(handle.as_str(), &path, None)
        .expect("open dataset");
    let tickets = StreamRegistry::new();
    let host = SkpHost::new(
        catalog.clone(),
        tickets.clone(),
        watch_support::no_watch_arm(),
        session_end_channel().0,
    );
    host.generations()
        .mint_for_open(handle.as_str(), spatial_skp::v0::SessionRef::mint());
    let ticket = host
        .viewport_query(ViewportQueryRequest {
            skp: SKP_VERSION.to_string(),
            dataset: handle,
            bbox: None,
            bbox_crs: None,
            limit: None,
            filter: Some(
                Filter::new(predicate, FILTER_DIALECT_DUCKDB_EXPR_0)
                    .expect("the one admitted wire dialect must construct"),
            ),
            columns: None,
            unplaced_rows: false,
        })
        .expect("viewport_query mints a ticket for a float filter");

    let factory = EngineSourceFactory::ticket_only(catalog, tickets, host.generations());
    let (mut source, _cancel) = factory
        .create(&OpenRequest {
            operation: OPERATION.to_string(),
            params: ticket.stream.as_str().as_bytes().to_vec(),
        })
        .expect("the ticket redeems into a source");

    let mut ids: Vec<u64> = Vec::new();
    let mut buf = Vec::new();
    while let Some(item) = source.next_into(&mut buf) {
        if let Err(detail) = item {
            panic!("the data plane received a terminal error: {detail}");
        }
        let reader = arrow::ipc::reader::StreamReader::try_new(Cursor::new(&buf), None)
            .expect("each buffer is an Arrow IPC stream");
        for batch in reader {
            let batch = batch.expect("decode batch");
            let col = batch
                .column_by_name("id")
                .expect("batch has id")
                .as_any()
                .downcast_ref::<UInt64Array>()
                .expect("id arrives as UInt64");
            ids.extend(col.values().iter().copied());
        }
        buf.clear();
    }
    ids
}

/// The ids of 0 to 13 DuckDB's ordering admits under `column > bound`: NaN sorts above every
/// number, so a NaN row always passes, and a finite or infinite one passes when it is above `bound`.
fn expected_above(bound: f64) -> BTreeSet<u64> {
    (0..FEATURES as u64)
        .filter(|id| {
            let v = FILTER_WITNESS_F64[(*id as usize) % FILTER_WITNESS_F64.len()];
            v.is_nan() || v > bound
        })
        .collect()
}

fn assert_ids(ids: Vec<u64>, expected: BTreeSet<u64>, what: &str) {
    let got: BTreeSet<u64> = ids.iter().copied().collect();
    assert_eq!(
        ids.len(),
        got.len(),
        "no id may be delivered twice; delivered {ids:?}"
    );
    assert_eq!(
        got, expected,
        "{what} must return every row DuckDB's ordering admits, NaN rows included (ids 5 and 12 \
         are the NaN rows); delivered {ids:?}"
    );
}

#[test]
fn a_float_filter_on_a_column_holding_nan_returns_duckdbs_ordering_through_viewport_query() {
    let ids = delivered_ids("k1-above-zero.parquet", "f64 > 0");
    assert_ids(ids, expected_above(0.0), "`f64 > 0`");
}

/// K2 (Amendment 5, item 2): K1's call with the filter `f64 > 1e20`. Of ids 0 to 13 the ones whose
/// `id % 7` is 2, 3 or 5 (the largest finite number, infinity and NaN) are above 1e20 in DuckDB's
/// ordering, so the expected ids are 2, 3, 5, 9, 10 and 12. Id 12 sits in a group of two rows
/// holding NaN and 1e20, whose stored largest value is 1e20: a statistics-based drop leaves it out.
#[test]
fn a_float_filter_above_a_groups_stored_values_keeps_its_nan_row_through_viewport_query() {
    let ids = delivered_ids("k2-above-1e20.parquet", "f64 > 1e20");
    assert_ids(ids, BTreeSet::from([2, 3, 5, 9, 10, 12]), "`f64 > 1e20`");
    assert_eq!(
        expected_above(1e20),
        BTreeSet::from([2, 3, 5, 9, 10, 12]),
        "the expected set follows from the fixture's witness values"
    );
}
