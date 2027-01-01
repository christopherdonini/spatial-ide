// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! The rows `slice-host` prints about a file, read from the built binary's standard output.

use std::io::{BufRead, BufReader};
use std::process::{Child, Command, Stdio};
use std::sync::mpsc;
use std::time::{Duration, Instant};

use spatial_engine::fixture::{write_with_geo_keys, LV95_PROJJSON};

/// A harness ceiling, never a claim: how long the rows are waited for.
const CHILD_WAIT: Duration = Duration::from_secs(60);

/// The host this test started, ended by its own handle however the test ends.
struct Host(Child);

impl Drop for Host {
    fn drop(&mut self) {
        let _ = self.0.kill();
        let _ = self.0.wait();
    }
}

// RECORDED MUTATION: the_crs_row_prints_a_files_identifier_without_its_hidden_characters: (a) the row `crs` prints the identifier raw; expected failure: the first assert_eq. (b) the row `geoparquet` prints the version raw; expected failure: the second assert_eq.
#[test]
fn the_crs_row_prints_a_files_identifier_without_its_hidden_characters() {
    let dir = std::env::temp_dir().join("spatial-kernel-slice-host-rows");
    std::fs::create_dir_all(&dir).expect("scratch folder");
    // The authority of the definition's own `id`, and the version, each with a JSON escape.
    let own_id = r#""authority": "EPSG", "code": 2056"#;
    assert_eq!(LV95_PROJJSON.matches(own_id).count(), 1);
    let crs = LV95_PROJJSON.replace(own_id, r#""authority": "EP\u001bSG", "code": 2056"#);
    let geo = format!(
        r#"{{"version":"1.1.0\u001b[2J","primary_column":"geometry","columns":{{"geometry":{{"encoding":"WKB","geometry_types":["Polygon"],"crs":{crs}}}}}}}"#
    );
    let path = dir.join("hidden-id.parquet");
    write_with_geo_keys(&path, &[Some(&geo)], 0);

    let mut host = Host(
        Command::new(env!("CARGO_BIN_EXE_slice-host"))
            .arg("--data")
            .arg(&path)
            .stdout(Stdio::piped())
            .spawn()
            .expect("run slice-host"),
    );
    let out = host.0.stdout.take().expect("piped");
    let (send, rows) = mpsc::channel();
    std::thread::spawn(move || {
        for line in BufReader::new(out).lines().map_while(Result::ok) {
            if send.send(line).is_err() {
                break;
            }
        }
    });
    let deadline = Instant::now() + CHILD_WAIT;
    let row = |start: &str| loop {
        let line = rows
            .recv_timeout(deadline.saturating_duration_since(Instant::now()))
            .unwrap_or_else(|e| panic!("no `{start}` row: {e}"));
        if line.starts_with(start) {
            return line;
        }
    };
    assert_eq!(
        row("crs "),
        "crs          : EP\u{fffd}SG:2056 (source: file)"
    );
    assert_eq!(row("geoparquet "), "geoparquet   : 1.1.0\u{fffd}[2J");
}
