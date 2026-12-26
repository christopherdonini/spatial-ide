// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! A filter may compare a date column with a written date
//! (`governance/forms/engine/DATES-FILTERED-STEP-2-FULL-PREREGISTRATION.md`, sections 4 and 5 and
//! Amendment 1): T1, T6 and T10 to T12, against a real, opened `Dataset`, so that all of admission
//! runs. The file is `write_date_column`'s.

use arrow::array::{Array, UInt64Array};
use spatial_engine::fixture::{configured_connection, write_date_column, DATE_COLUMN_DAYS};
use spatial_engine::{
    AdmittedPredicate, Bbox, CancelToken, Dataset, FilterError, PredicateAdmitError, ViewportQuery,
    ID_COLUMN,
};
use std::collections::BTreeSet;
use std::path::PathBuf;

/// The construct of the refusal of a date that is not written as the one admitted text.
const S1C: &str = "a date that is not written like DATE '2024-03-15' (four digits, two and two, a day that exists, years 0001 to 9999)";

fn date_file() -> PathBuf {
    static FIXTURE: std::sync::OnceLock<PathBuf> = std::sync::OnceLock::new();
    FIXTURE
        .get_or_init(|| {
            let dir = std::env::temp_dir().join("spatial-engine-date-filter-tests");
            std::fs::create_dir_all(&dir).unwrap();
            let path = dir.join("date-column.parquet");
            write_date_column(&path);
            path
        })
        .clone()
}

fn dataset() -> Dataset {
    Dataset::open(date_file()).expect("open")
}

/// What admission answers for `text`, as one line: the refusal's code and, where it has one, its
/// whole construct.
fn answer(ds: &Dataset, text: &str) -> String {
    match AdmittedPredicate::admit(text, ds) {
        Ok(_) => "admitted".to_string(),
        Err(PredicateAdmitError::Filter(e)) => match e {
            FilterError::ConstructNotAdmitted { construct } => format!("construct: {construct}"),
            FilterError::TypeNotAdmitted { construct, .. } => format!("type: {construct}"),
            FilterError::Unparsable { .. } => "unparsable".to_string(),
            FilterError::RejectedByBinder { .. } => "binder".to_string(),
            FilterError::UnknownColumn { column, .. } => format!("unknown column: {column}"),
            FilterError::NotBoolean { inferred_type } => format!("not boolean: {inferred_type}"),
            other => format!("{other:?}"),
        },
        Err(other) => format!("{other:?}"),
    }
}

/// Asks every row of the table and fails once, with every row that answered otherwise.
fn assert_answers(rows: &[(String, String)]) {
    let ds = dataset();
    let wrong: Vec<String> = rows
        .iter()
        .filter_map(|(text, want)| {
            let got = answer(&ds, text);
            println!("ANSWER `{text}`: {got}");
            (got != *want).then(|| format!("`{text}`: expected {want} | got {got}"))
        })
        .collect();
    assert!(
        wrong.is_empty(),
        "{} of {} rows answered otherwise:\n{}",
        wrong.len(),
        rows.len(),
        wrong.join("\n")
    );
}

fn rows(table: &[(&str, &str)]) -> Vec<(String, String)> {
    table
        .iter()
        .map(|(text, want)| (text.to_string(), want.to_string()))
        .collect()
}

/// T1: one table of texts, admitted and refused.
// RECORDED MUTATION (M1, this form, section 5): in `engine/src/predicate.rs::date_cast_text`, remove the test of `try_cast`. Expected failure: the `TRY_CAST` row.
// OBSERVED AT ee5603767 (M1, applied alone, run, reverted): red: "1 of 71 rows answered otherwise:" with the row `d >= TRY_CAST('2024-03-15' AS DATE)` among them.
// RECORDED MUTATION (M2, this form, section 5): in `date_cast_text`, accept any `cast_type.id`. Expected failure: `d > TIMESTAMP '2024-03-15'`.
// OBSERVED AT ee5603767 (M2, applied alone, run, reverted): red: "10 of 71 rows answered otherwise:" with the row `d > TIMESTAMP '2024-03-15'` among them.
// RECORDED MUTATION (M5, this form, section 5): in `is_calendar_date_text`, let the year start at 0. Expected failure: the `0000-01-01` row.
// OBSERVED AT ee5603767 (M5, applied alone, run, reverted): red: "1 of 71 rows answered otherwise:" with the row `d >= DATE '0000-01-01'` among them.
// RECORDED MUTATION (M7, this form, section 5): in `is_calendar_date_text`, remove the test of the two hyphens. Expected failure: the `2024/01/01` row.
// OBSERVED AT ee5603767 (M7, applied alone, run, reverted): red: "3 of 71 rows answered otherwise:" with the row `d >= DATE '2024/01/01'` among them.
// RECORDED MUTATION (M9, this form, section 5): in `walk_expr`'s `COMPARE_IN` arm, admit only a `CONSTANT` member. Expected failure: the admitted `IN` row.
// OBSERVED AT ee5603767 (M9, applied alone, run, reverted): red: "3 of 71 rows answered otherwise:" with the row `DATE '2024-03-15' IN (DATE '2024-03-15')` among them.
// RECORDED MUTATION (M13, this form, section 5): in `walk_expr`'s `CAST` arm, return `Ok` for every `Some` of `date_cast_text`, without the calendar check. Expected failure: `nosuch > DATE '2024-3-15'`.
// OBSERVED AT ee5603767 (M13, applied alone, run, reverted): red: "1 of 71 rows answered otherwise:" with the row `nosuch > DATE '2024-3-15'` among them.
// RECORDED MUTATION (M14, this form, section 5): in `is_calendar_date_text`, read the numbers by `parse::<u32>` with no digit test. Expected failure: the `+024-03-15` row.
// OBSERVED AT ee5603767 (M14, applied alone, run, reverted): red: "3 of 71 rows answered otherwise:" with the row `d >= DATE '+024-03-15'` among them.
// RECORDED MUTATION (N2, this form, Amendment 6): in `is_calendar_date_text`, read the year from after a leading hyphen, `number(&bytes[usize::from(bytes[0] == b'-')..4]),`. Expected failure: the `-949-07-11` row.
// OBSERVED on the working tree over 8a6d3858791b3b7908434fc2051ec5a39d24d80e (N2, applied alone, run, reverted): red: "1 of 73 rows answered otherwise:" with the row `d >= DATE '-949-07-11'`, and no other.
#[test]
fn one_table_of_date_texts_admitted_and_refused() {
    let s1 = format!("construct: {S1C}");
    let s1 = s1.as_str();
    let cast = "construct: CAST";
    let member = "construct: IN with a non-literal list member";
    let admitted = "admitted";

    let mut table = rows(&[
        // The one construct.
        ("d >= DATE '2024-03-15'", admitted),
        ("d >= CAST('2024-03-15' AS DATE)", admitted),
        ("d >= '2024-03-15'::DATE", admitted),
        // Other casts and typed literals.
        ("d >= TRY_CAST('2024-03-15' AS DATE)", cast),
        ("d = TRUE", cast),
        ("zone = FALSE", cast),
        ("d > TIMESTAMP '2024-03-15'", cast),
        ("d > TIMESTAMPTZ '2024-03-15'", cast),
        ("d > TIME '10:00:00'", cast),
        ("d > INTERVAL '1 day'", cast),
        ("d > INTEGER '5'", cast),
        ("d > '1'::INTEGER", cast),
        ("d > CAST('2024-03-15' AS VARCHAR)", cast),
        ("d > '{2024-03-15}'::DATE[]", cast),
        ("d > '2024-03-15'::DATE(3)", cast),
        ("d > CAST(NULL AS DATE)", cast),
        ("d > CAST(20240315 AS DATE)", cast),
        ("d > CAST(d AS DATE)", cast),
        ("d > CAST(zone AS DATE)", cast),
        ("d > CAST((SELECT '2024-03-15') AS DATE)", cast),
        ("d > CAST(lower('2024-03-15') AS DATE)", cast),
        ("d > '2024-03-15'::VARCHAR::DATE", cast),
        ("d > (DATE '2024-03-15')::DATE", cast),
        ("d > '2024-03-15'::BLOB::DATE", cast),
        // Refused before the walk reaches a date, or as something else.
        (
            "d > CAST(? AS DATE)",
            "construct: a bind parameter (the statement's named_param_map is non-empty)",
        ),
        ("d > current_date", "unknown column: current_date"),
        ("d > today()", "construct: a function call (`today`)"),
        (
            "d > make_date(2024, 3, 15)",
            "construct: a function call (`make_date`)",
        ),
        (
            "d > date_trunc('day', d)",
            "construct: a function call (`date_trunc`)",
        ),
        // A date inside another construct is not walked.
        (
            "d > greatest(DATE '2024-03-15', d)",
            "construct: a function call (`greatest`)",
        ),
        // Arithmetic, a bare date, a date under a junction.
        ("d = DATE '2024-03-15' + 1", "type: +"),
        ("d = DATE '2024-03-15' - 1", "type: -"),
        ("d = DATE '2024-03-15' * 2", "binder"),
        ("DATE '2024-03-15' / 2 > 0", "binder"),
        ("DATE '2024-03-15'", "not boolean: Date32"),
        ("NOT DATE '2024-03-15'", "type: NOT"),
        ("DATE '2024-03-15' AND zone = 'a'", "type: AND"),
        ("DATE '2024-03-15' OR zone = 'a'", "type: OR"),
        // A date as the operand or the pattern of LIKE.
        ("DATE '2024-03-15' LIKE '2024%'", "binder"),
        (
            "zone LIKE DATE '2024-03-15'",
            "construct: `~~` (LIKE/ILIKE) with a non-literal pattern",
        ),
        (
            "zone ILIKE DATE '2024-03-15'",
            "construct: `~~*` (LIKE/ILIKE) with a non-literal pattern",
        ),
        // Where any literal may stand.
        ("DATE '2024-03-15' IN (DATE '2024-03-15')", admitted),
        ("DATE '2024-03-15' IS NULL", admitted),
        ("DATE '2024-03-15' IS NOT NULL", admitted),
        (
            "NOT (d BETWEEN DATE '2024-01-01' AND DATE '2024-12-31')",
            admitted,
        ),
        ("d IN (DATE '2024-03-15')", admitted),
        ("zone IN (TRUE)", member),
        (
            "d NOT IN (DATE '2024-03-15')",
            "construct: OPERATOR::COMPARE_NOT_IN",
        ),
        // The text of the date is checked in the walk.
        ("d IN (DATE '2024-3-15')", s1),
        ("nosuch > DATE '2024-3-15'", s1),
        ("d > x'323032342d30332d3135'::DATE", s1),
        ("d >= CAST('2024-3-15' AS DATE)", s1),
        ("d >= '2024-3-15'::DATE", s1),
        // A text that is no date, beside a date column.
        ("d > 'abc'", "type: >"),
    ]);

    // Texts that are not the one admitted text, each inside `DATE '…'`.
    for text in [
        "2024-3-15",
        "2024-1-1",
        "2024/01/01",
        "2024-03-15 00:00:00",
        "infinity",
        "-infinity",
        "epoch",
        " 2024-03-15 ",
        "0000-01-01",
        "10000-01-01",
        "-949-07-11",
        "+024-03-15",
        "2024-+3-15",
        "2024-03-+5",
        "2024-01/01",
        "2024/01-01",
        "２０２４-03-15",
        "2024-03-é",
        "202é-3-15",
    ] {
        table.push((format!("d >= DATE '{text}'"), s1.to_string()));
    }
    assert_answers(&table);

    // The expression forms whose refusal names a node class or an operator of the library: each is
    // refused for the outer node, with the words it has today.
    let unrecognized = |class: &str| {
        format!(
            "construct: an unrecognized node class `{class}` — refused, never admitted, because \
             this module cannot name what it would be admitting"
        )
    };
    let extract = "construct: OPERATOR::ARRAY_EXTRACT".to_string();
    assert_answers(&[
        (
            "d = CASE WHEN zone = 'a' THEN DATE '2024-03-15' END".to_string(),
            unrecognized("CASE"),
        ),
        (
            "d = COALESCE(DATE '2024-03-15', d)".to_string(),
            "construct: OPERATOR::OPERATOR_COALESCE".to_string(),
        ),
        ("d = [DATE '2024-03-15'][1]".to_string(), extract.clone()),
        (
            "d = max(DATE '2024-03-15') OVER ()".to_string(),
            unrecognized("WINDOW"),
        ),
        (
            "d > DATE '2024-03-15' COLLATE nocase".to_string(),
            unrecognized("COLLATE"),
        ),
        (
            "d = list_transform([1], x -> DATE '2024-03-15')[1]".to_string(),
            extract,
        ),
    ]);
}

/// The ids, in the fixture, whose stored day fits `keep`.
fn ids_where(keep: impl Fn(Option<i32>, &str) -> bool) -> BTreeSet<u64> {
    DATE_COLUMN_DAYS
        .iter()
        .enumerate()
        .filter_map(|(i, day)| {
            let zone = if i % 2 == 0 { "a" } else { "b" };
            keep(*day, zone).then_some(i as u64 + 1)
        })
        .collect()
}

/// The ids a stream delivers for `filter`, admitted as a filter is, with `area` or without.
fn streamed_ids(ds: &Dataset, filter: &str, area: Option<Bbox>) -> BTreeSet<u64> {
    let predicate = AdmittedPredicate::admit(filter, ds)
        .unwrap_or_else(|e| panic!("`{filter}` must be admitted: {e}"));
    let query = match area {
        Some(bbox) => ViewportQuery::viewport(bbox, "EPSG:2056"),
        None => ViewportQuery::all(),
    }
    .with_filter(predicate);
    let mut stream = ds
        .stream_with_cancel(&query, CancelToken::new())
        .unwrap_or_else(|e| panic!("`{filter}` must stream: {e}"));
    let mut ids = BTreeSet::new();
    let mut buf = Vec::new();
    while let Some(info) = stream.next_into(&mut buf) {
        info.unwrap_or_else(|e| panic!("`{filter}`: a batch: {e}"));
        let reader = arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(&buf), None)
            .expect("ipc reader");
        for batch in reader {
            let batch = batch.expect("record batch");
            let column = batch
                .column_by_name(ID_COLUMN)
                .expect("the id column")
                .as_any()
                .downcast_ref::<UInt64Array>()
                .expect("ids are u64")
                .clone();
            for row in 0..column.len() {
                assert!(ids.insert(column.value(row)), "`{filter}`: an id twice");
            }
        }
        buf.clear();
    }
    ids
}

/// The ids the library itself gives for `filter` asked over the file.
fn library_ids(filter: &str) -> BTreeSet<u64> {
    let conn = configured_connection().expect("conn");
    let mut stmt = conn
        .prepare(&format!("SELECT id FROM read_parquet(?) WHERE ({filter})"))
        .expect("prepare");
    let path = date_file().to_string_lossy().to_string();
    let ids = stmt
        .query_map([path.as_str()], |row| row.get::<_, u64>(0))
        .expect("query")
        .collect::<Result<BTreeSet<_>, _>>()
        .expect("rows");
    ids
}

/// The library's optimised plan of `filter` over the file, as its own JSON.
fn plan_of(filter: &str) -> serde_json::Value {
    let conn = configured_connection().expect("conn");
    let path = date_file().to_string_lossy().replace('\'', "''");
    let statement = format!("SELECT id FROM read_parquet('{path}') WHERE ({filter})");
    let text: String = conn
        .query_row(
            &format!(
                "SELECT json_serialize_plan('{}', optimize := true)::VARCHAR",
                statement.replace('\'', "''")
            ),
            [],
            |row| row.get(0),
        )
        .expect("serialise the plan");
    let plan: serde_json::Value = serde_json::from_str(&text).expect("plan json");
    assert_eq!(
        plan.get("error").and_then(serde_json::Value::as_bool),
        Some(false),
        "`{filter}`: the plan could not be serialised: {text}"
    );
    plan
}

/// Whether any object anywhere in `v` fits `found`.
fn any_object(
    v: &serde_json::Value,
    found: &impl Fn(&serde_json::Map<String, serde_json::Value>) -> bool,
) -> bool {
    match v {
        serde_json::Value::Object(map) => {
            found(map) || map.values().any(|child| any_object(child, found))
        }
        serde_json::Value::Array(items) => items.iter().any(|child| any_object(child, found)),
        _ => false,
    }
}

fn has_cast(plan: &serde_json::Value) -> bool {
    any_object(plan, &|map| {
        map.values()
            .any(|value| value.as_str() == Some("BOUND_CAST"))
    })
}

/// A value of the library's of type `DATE`: an object with a `type` whose `id` is `DATE`, and
/// `is_null`.
fn has_date_value(plan: &serde_json::Value) -> bool {
    any_object(plan, &|map| {
        map.contains_key("is_null")
            && map
                .get("type")
                .and_then(|t| t.get("id"))
                .and_then(serde_json::Value::as_str)
                == Some("DATE")
    })
}

/// T6: a date filter gives the rows whose stored day fits. Two witnesses share no code with the
/// product: the fixture's stored days compared as numbers, and the same condition asked of the
/// library directly. The plan carries no cast and a constant of type DATE, with a control that does
/// show a cast on the column. The control's plan is read and the statement is not run: on this file
/// such a comparison ends in a conversion error.
///
/// The plan is that of a plain `SELECT` with the filter, asked of the library. The statement the
/// product composes is built by a private function and no public call gives its text, so the plan of
/// the composed statement stands on the probe run P3 (`state/consults/2026-12-26-dates-filtered-step-2-probe-run-p3-tester-report.md`).
// RECORDED MUTATION (M9, this form, section 5): in `walk_expr`'s `COMPARE_IN` arm, admit only a `CONSTANT` member. Expected failure: the `IN` row is not admitted.
// OBSERVED AT ee5603767 (M9, applied alone, run, reverted): red: "`d IN (DATE '1969-12-31', DATE '2024-03-15')` must be admitted: refused: IN with a non-literal list member is not on the admitted" (cut here).
// RECORDED MUTATION (M10, this form, section 5): in `duckdb_type_name`, remove the `Date32` arm. Expected failure: the first row is not admitted.
// OBSERVED AT ee5603767 (M10, applied alone, run, reverted): red: "`d = DATE '2024-03-15'` must be admitted: refused: `d` cannot be filtered on — type is Date32, which this namespace admits but has" (cut here).
#[test]
fn a_date_filter_gives_the_rows_whose_stored_day_fits() {
    const D: i32 = 19_797; // 2024-03-15
    const EPOCH: i32 = 0; // 1970-01-01
    const FIRST: i32 = -719_162; // 0001-01-01
    const LAST: i32 = 2_932_896; // 9999-12-31

    type Keep = fn(Option<i32>, &str) -> bool;
    let table: [(&str, Keep, &[u64]); 15] = [
        (
            "d = DATE '2024-03-15'",
            |d, _| d.is_some_and(|d| d == D),
            &[15],
        ),
        (
            "d <> DATE '1970-01-01'",
            |d, _| d.is_some_and(|d| d != EPOCH),
            &[1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15],
        ),
        (
            "d < DATE '1970-01-01'",
            |d, _| d.is_some_and(|d| d < EPOCH),
            &[1, 2, 3, 4, 5, 6],
        ),
        (
            "d <= DATE '0001-01-01'",
            |d, _| d.is_some_and(|d| d <= FIRST),
            &[1, 2, 3, 4, 5],
        ),
        (
            "d > DATE '9999-12-31'",
            |d, _| d.is_some_and(|d| d > LAST),
            &[11, 12, 13, 14],
        ),
        (
            "d >= DATE '2024-03-15'",
            |d, _| d.is_some_and(|d| d >= D),
            &[9, 10, 11, 12, 13, 14, 15],
        ),
        (
            "d BETWEEN DATE '0001-01-01' AND DATE '9999-12-31'",
            |d, _| d.is_some_and(|d| (FIRST..=LAST).contains(&d)),
            &[5, 6, 7, 8, 9, 10, 15],
        ),
        (
            "d IN (DATE '1969-12-31', DATE '2024-03-15')",
            |d, _| d.is_some_and(|d| d == -1 || d == D),
            &[6, 15],
        ),
        (
            "NOT (d < DATE '1970-01-01')",
            |d, _| d.is_some_and(|d| d >= EPOCH),
            &[7, 8, 9, 10, 11, 12, 13, 14, 15],
        ),
        ("d IS NULL", |d, _| d.is_none(), &[16]),
        (
            "d >= DATE '2024-03-15' AND zone = 'a'",
            |d, zone| d.is_some_and(|d| d >= D) && zone == "a",
            &[9, 11, 13, 15],
        ),
        (
            "d = DATE '2024-03-15' OR d IS NULL",
            |d, _| d.is_none_or(|d| d == D),
            &[15, 16],
        ),
        (
            "DATE '2024-03-15' <= d",
            |d, _| d.is_some_and(|d| D <= d),
            &[9, 10, 11, 12, 13, 14, 15],
        ),
        (
            "d IS DISTINCT FROM DATE '1970-01-01'",
            |d, _| d != Some(EPOCH),
            &[1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16],
        ),
        (
            "d = d",
            |d, _| d.is_some(),
            &[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        ),
    ];

    let ds = dataset();
    // The boxes of the sixteen rows all lie inside this area.
    let area = Bbox {
        xmin: 2_500_000.0,
        ymin: 1_100_000.0,
        xmax: 2_700_000.0,
        ymax: 1_300_000.0,
    };
    for (filter, keep, ids) in table {
        let expected: BTreeSet<u64> = ids.iter().copied().collect();
        assert_eq!(
            ids_where(keep),
            expected,
            "`{filter}`: the fixture's days compared as numbers"
        );
        assert_eq!(
            library_ids(filter),
            expected,
            "`{filter}`: asked of the library"
        );
        assert_eq!(
            streamed_ids(&ds, filter, None),
            expected,
            "`{filter}`: streamed"
        );
        assert_eq!(
            streamed_ids(&ds, filter, Some(area)),
            expected,
            "`{filter}`: streamed with an area"
        );
        if filter.contains("DATE '") {
            let plan = plan_of(filter);
            assert!(!has_cast(&plan), "`{filter}`: a cast in the plan: {plan}");
            assert!(
                has_date_value(&plan),
                "`{filter}`: no constant of type DATE in the plan: {plan}"
            );
        }
    }

    for filter in ["d = CAST('2024-03-15' AS DATE)", "d = '2024-03-15'::DATE"] {
        let expected: BTreeSet<u64> = [15].into_iter().collect();
        assert_eq!(library_ids(filter), expected, "`{filter}`: the library");
        assert_eq!(streamed_ids(&ds, filter, None), expected, "`{filter}`");
        assert_eq!(
            streamed_ids(&ds, filter, Some(area)),
            expected,
            "`{filter}`: with an area"
        );
        assert!(!has_cast(&plan_of(filter)), "`{filter}`: a cast");
    }

    let control = "CAST(d AS TIMESTAMP) >= CAST('2024-03-15 00:00:00' AS TIMESTAMP)";
    assert!(
        has_cast(&plan_of(control)),
        "the control: a cast on the column must show in the plan, or the check above says nothing"
    );
}

/// T10: every spelling the library reads as the one date node is admitted, and its neighbours are
/// not (the table of Amendment 1, section 3), each at the right of `d >=`.
// RECORDED MUTATION (M16, this form, section 5): in `engine/src/predicate.rs::date_cast_text`, refuse a child whose `alias` is not empty. Expected failure: `date(x := '2024-03-15')`.
// OBSERVED AT ee5603767 (M16, applied alone, run, reverted): red: "4 of 83 rows answered otherwise:" with the row `d >= date(x := '2024-03-15')` among them.
#[test]
fn every_spelling_the_library_reads_as_the_one_date_is_admitted_and_its_neighbours_are_not() {
    let s1 = format!("construct: {S1C}");
    let s1 = s1.as_str();
    let cast = "construct: CAST";
    let admitted = "admitted";
    let binder = "binder";
    let parameter = "construct: a bind parameter (the statement's named_param_map is non-empty)";
    let window = "construct: an unrecognized node class `WINDOW` — refused, never admitted, \
                  because this module cannot name what it would be admitting";

    // The calls, `TREAT` and `SETOF`: each is asked with the date and with a text that fails.
    let calls = [
        "date('2024-03-15')",
        "DATE ('2024-03-15')",
        "\"date\"('2024-03-15')",
        "date(('2024-03-15'))",
        "date($$2024-03-15$$)",
        "main.date('2024-03-15')",
        "pg_catalog.date('2024-03-15')",
        "nosuch.date('2024-03-15')",
        "nosuchcat.nosuch.date('2024-03-15')",
        "d.date('2024-03-15')",
        "date(DISTINCT '2024-03-15')",
        "date(ALL '2024-03-15')",
        "date(VARIADIC '2024-03-15')",
        "date(x := '2024-03-15')",
        "date(x => '2024-03-15')",
        "date('2024-03-15' ORDER BY nosuch)",
        "date('2024-03-15') FILTER (WHERE zone = 'a')",
        "date('2024-03-15') EXPORT_STATE",
        "TREAT('2024-03-15' AS DATE)",
        "TREAT('2024-03-15' AS nosuch.date)",
        "TREAT('2024-03-15' AS DATE[])",
        "TREAT('2024-03-15' AS DATE(3))",
        "CAST('2024-03-15' AS SETOF date)",
    ];
    let spellings: &[(&str, &str)] = &[
        ("DATE '2024-03-15'", admitted),
        ("date '2024-03-15'", admitted),
        ("\"date\" '2024-03-15'", admitted),
        ("DATE/* a day */'2024-03-15'", admitted),
        ("DATE -- a day\n'2024-03-15'", admitted),
        ("CAST('2024-03-15' AS DATE)", admitted),
        ("cast ( '2024-03-15' /* a day */ as Date )", admitted),
        ("CAST('2024-03-15' AS \"date\")", admitted),
        ("'2024-03-15'::DATE", admitted),
        ("'2024-03-15' :: date", admitted),
        ("DATE $$2024-03-15$$", admitted),
        ("DATE E'2024-03-15'", admitted),
        ("DATE U&'2024-03-15'", "unparsable"),
        ("CAST('2024-03-15' AS main.date)", admitted),
        ("main.date '2024-03-15'", admitted),
        ("CAST('2024-03-15' AS memory.main.date)", admitted),
        ("CAST('2024-03-15' AS nosuch.date)", binder),
        ("nosuch.date '2024-03-15'", binder),
        ("CAST('2024-03-15' AS pg_catalog.date)", binder),
        ("CAST('2024-03-15' AS nosuchcat.main.date)", binder),
        ("date(x'323032342d30332d3135')", s1),
        ("date(d)", cast),
        ("date(NULL)", cast),
        ("date(20240315)", cast),
        ("date(lower('2024-03-15'))", cast),
        ("date((SELECT '2024-03-15'))", cast),
        ("date('2024-03-15', 1)", "unparsable"),
        ("date()", "unparsable"),
        ("date(*)", "unparsable"),
        ("date(?)", parameter),
        ("date('2024-03-15' ORDER BY ?)", parameter),
        ("date('2024-03-15') OVER ()", window),
        (
            "timestamptz('2024-03-15')",
            "construct: a function call (`timestamptz`)",
        ),
        (
            "datetime('2024-03-15')",
            "construct: a function call (`datetime`)",
        ),
        (
            "TREAT('2024-03-15' AS TIMESTAMP)",
            "construct: a function call (`timestamp`)",
        ),
        ("time('2024-03-15')", "unparsable"),
        ("timestamp('2024-03-15')", "unparsable"),
        ("interval('2024-03-15')", cast),
    ];

    let mut table: Vec<(String, String)> = spellings
        .iter()
        .map(|(spelling, want)| (format!("d >= {spelling}"), want.to_string()))
        .collect();
    for call in calls {
        let bad = call.replace("2024-03-15", "2024-3-15");
        table.push((format!("d >= {call}"), admitted.to_string()));
        table.push((format!("d >= {bad}"), s1.to_string()));
    }
    assert_answers(&table);
}

/// T11: what the library drops beside a written date never reaches the rows, and a text of more
/// than one statement is refused by the first stage.
// RECORDED MUTATION (M18, this form, section 5): in `engine/src/predicate.rs::parse_and_children`, skip the test of the payload's `error`. Expected failure: the `PIVOT` text, by the words of its detail.
// OBSERVED AT ee5603767 (M18, applied alone, run, reverted): red: "`d >= date('2024-03-15') FILTER (WHERE zone IN (SELECT * FROM (PIVOT (SELECT 'a' AS k) ON k USING count(*))))`: refused, but not" (cut here).
#[test]
fn what_is_dropped_beside_a_date_never_reaches_the_rows_and_a_second_statement_is_refused() {
    let ds = dataset();
    let all_from_the_day: BTreeSet<u64> = (9..=15).collect();

    let kept: BTreeSet<u64> = [9, 11, 13, 15].into_iter().collect();
    assert_eq!(
        streamed_ids(&ds, "d >= date('2024-03-15') AND zone = 'a'", None),
        kept,
        "the control: these ids tell a clause that is kept from one that is dropped"
    );

    for filter in [
        "d >= date('2024-03-15') FILTER (WHERE zone = 'a')",
        "d >= date('2024-03-15') FILTER (WHERE nosuch = 1)",
        "d >= date('2024-03-15') FILTER (WHERE nosuchfunction(d))",
        "d >= date('2024-03-15') FILTER (WHERE read_csv('no-such-file.csv') IS NOT NULL)",
        "d >= date('2024-03-15' ORDER BY nosuch)",
        "d >= TREAT('2024-03-15' AS nosuch.date)",
    ] {
        assert_eq!(
            streamed_ids(&ds, filter, None),
            all_from_the_day,
            "`{filter}`"
        );
        let predicate = AdmittedPredicate::admit(filter, &ds).expect("admitted");
        assert_eq!(
            predicate.referenced_columns(),
            ["d".to_string()],
            "`{filter}`: the columns"
        );
    }

    let pivot = "d >= date('2024-03-15') FILTER (WHERE zone IN \
                 (SELECT * FROM (PIVOT (SELECT 'a' AS k) ON k USING count(*))))";
    match AdmittedPredicate::admit(pivot, &ds) {
        Err(PredicateAdmitError::Filter(FilterError::Unparsable { detail })) => assert!(
            detail.contains("Only SELECT statements can be serialized to json!"),
            "`{pivot}`: refused, but not for being more than one statement: {detail}"
        ),
        other => panic!("`{pivot}`: expected the first stage's refusal, got {other:?}"),
    }

    let two = "1=1); SELECT 1 WHERE (1=1";
    match AdmittedPredicate::admit(two, &ds) {
        Err(PredicateAdmitError::Filter(e @ FilterError::NotASingleExpression { .. })) => {
            println!("ANSWER `{two}`: {e:?}")
        }
        other => panic!("`{two}`: expected a refusal of two statements, got {other:?}"),
    }
}

/// T12: the bundled library is the one the date spellings were read against.
// RECORDED MUTATION (M17, this form, section 5): in `engine/src/dataset.rs::Dataset::duckdb_version`, make `SELECT version()` `SELECT 'v1.5.6'`. Expected failure: the message below.
// OBSERVED AT ee5603767 (M17, applied alone, run, reverted): red: "assertion `left == right` failed: the version of the bundled library changed: ADV-2026-12-24-49 item 4 sends a change of version" (cut here).
#[test]
fn the_bundled_library_is_the_one_the_date_spellings_were_read_against() {
    assert_eq!(
        dataset().duckdb_version().expect("version"),
        "v1.5.5",
        "the version of the bundled library changed: ADV-2026-12-24-49 item 4 sends a change of \
         version to the human before the date spellings are relied on"
    );
}
