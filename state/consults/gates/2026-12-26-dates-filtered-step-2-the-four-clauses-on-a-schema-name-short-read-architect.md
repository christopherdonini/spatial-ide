THE FOUR CLAUSES ON A SCHEMA NAME, architect: signed 3 of 4; other words for a; a name before date reaches more than the library's own type no; the note is true and whole with them yes

Reviewed: cut/dates-filtered-step-2 @ 8ba8e8ed36ac6aa33710e97a730097d3139a5b29, as it stands on disk in D:/wt/dates2-build-1224. I can run no git, so I did not check HEAD myself.

**Verdict:** the code is not in question. Clause a leaves out one case that an ordinary filter can reach: a catalogue name that does not exist. That is Correctness, words only. The words are not the human's; they are the reviewer's, fenced by the advisor. An unsigned clause goes to the advisor before the commit (ADV-2026-12-26-36 item 4).

"LIB" below is the src folder of the bundled library that the brief names.

## 1. The clauses

| | Clause | Answer | Shown by |
|---|---|---|---|
| a | refused at the bind if no type `date` is found under the schema name; both examples are such casts | true of both examples; **not signed**, because "all are taken but one" leaves out the catalogue case | T10: the two `nosuch.date` rows and the `pg_catalog.date` row answer `binder`; `main.date` and `memory.main.date` are admitted. LIB/planner/binder/expression/bind_type_expression.cpp, `ExpressionBinder::BindExpression(TypeExpression &, idx_t)`: a lookup that returns null is asked again with `OnEntryNotFound::THROW_EXCEPTION` |
| b | the name is not in the tree that the engine checks | **signed** | LIB/common/types.cpp: `LogicalType::Serialize` calls `UnboundType::TryDefaultBind`. `TryDefaultBindTypeExpression` then reads only `GetTypeName()` and `GetChildren()`, and a plain DATE is written. `date_cast_text` demands `type_info` null and passes these texts; otherwise T10 would answer `CAST` |
| c | the library looks it up when it binds | **signed** | LIB/planner/binder/expression/bind_cast_expression.cpp calls `binder.BindLogicalType(expr.cast_type)`. From there: `Binder::BindLogicalTypeInternal`, then the function named under a. Nothing is looked up earlier: the serializing step uses the static table of built-in types |
| d | no function is looked up | **signed** | The one lookup is for `CatalogType::TYPE_ENTRY`. The conversion is chosen by the source and target types in `BoundCastExpression::AddCastToType` (`GetCastFunction`), not by a name from the text. The error path for a type, `Catalog::CreateMissingEntryException`, compares names of types only |

**The catalogue name, `CAST('2024-03-15' AS nosuchcat.main.date)`.**
- By reading, it is refused at the bind. `Catalog::GetCatalog` throws `Catalog \"%s\" does not exist!` (LIB/catalog/catalog.cpp).
- It gives the same node, because `TransformTypeExpressionInternal` keeps the catalogue name only in the type expression, and b leaves it out.
- So it is a refused spelling, and the schema name in it, `main`, is one that does hold a `date`. "All are taken but one: a schema name" does not plainly cover it, and "That schema name" does not say that a catalogue name is looked up too.
- The new row of T10 has not been run. My words rest on the source until it is.

**The calls and `TREAT` with such a name.** "All are taken" holds. T10 admits `nosuch.date(…)`, `nosuchcat.nosuch.date(…)` and `TREAT('2024-03-15' AS nosuch.date)`. The exception says "in a cast", so it does not touch them.

**Other words.** They replace the whole ruled text, which is this:
~~~~
and all are taken but one: a schema name before `date` in a cast, as in `CAST('2024-03-15' AS nosuch.date)` or `nosuch.date '2024-03-15'`, is refused when the predicate is bound if the library finds no type `date` under it. That schema name is not in the tree that the engine checks; the library looks it up when it binds. No function is looked up for any of these spellings.
~~~~
The new text:
~~~~
and all are taken but one: a schema name before `date` in a cast, with or without a catalogue name before it, as in `CAST('2024-03-15' AS nosuch.date)` or `nosuch.date '2024-03-15'`, is refused when the predicate is bound if the library finds no type `date` under it. These names are not in the tree that the engine checks; the library looks them up when it binds. No function is looked up for any of these spellings.
~~~~

There are two changes: the insertion "with or without a catalogue name before it," and the plural in the second sentence. I computed no byte count and no hash.

| Clause of the new text | Checked against |
|---|---|
| with or without a catalogue name | T10: `memory.main.date` admitted; `nosuchcat.main.date` by source only: `Catalog::TryLookupEntry` (the overload with a catalogue name), then `Catalog::GetCatalog` |
| refused at the bind if no type `date` is under it | as a. Under a catalogue that does not exist the library finds nothing |
| these names are not in the tree | as b. The catalogue name is left out by the same function; `memory.main.date` admitted in T10 shows it |
| the library looks them up when it binds | as c. `type_catalog` and `type_schema` both go to `GetEntry` |
| no function is looked up | as d |

**Could a reader take it for more than it says?**
- "All are taken" speaks of spellings. The day itself must still be well written, and the note's second sentence says so.
- A name of one part may also be the name of a database, as in `memory.date`. The library tries that first (section 2). By reading, it finds its own `date` there and takes the text. The sentence stays true.

**The words before and after.**
- Before: "The parser gives the same node for a schema name before `date`" is true and joins well.
- After: "In some of these spellings the parser drops a part of the text: a schema name before `date` in a call" is true. It sets the call, where the name is dropped, against the cast, where it is looked up.
- "A dropped part is … not bound, run or opened" speaks of dropped parts only. The new text says beforehand that the name in a cast is not one of them.
- That list does not name the catalogue name in a call, which T10 shows is admitted as well. This is incomplete, not untrue, and I ask for no change.

## 2. What the lookup can reach, by reading

**Order, for a schema name alone (`nosuch.date`)**
1. `Binder::BindSchemaOrCatalog` (LIB/planner/binder/statement/bind_create.cpp) asks `DatabaseManager::GetDatabase` whether an attached database has that name.
   - `GetDatabaseInternal` does `databases.find(name)`, a look into a map in memory, and returns null if it is not there.
   - If a database has the name, `CheckAmbiguousCatalogOrSchema` looks for a schema of the same name. If there is one, the bind is refused as ambiguous. If not, the name is taken as the catalogue.
2. `CatalogEntryRetriever::GetEntry` calls `Catalog::GetEntry`, then `Catalog::TryLookupEntry`.
   - `GetCatalogEntries` gives the places to look: the search path's catalogues for that schema, or the default database if there are none. For `pg_catalog` and `information_schema` it is the system catalogue alone (`CatalogSearchPath::GetCatalogsForSchema`).
3. `Catalog::TryLookupEntryInternal` calls `DuckCatalog::LookupSchema`, then `DuckSchemaEntry::LookupEntry` in the set for types, by the name `date`.
   - Default entries are made only from the built-in tables: `DefaultSchemaGenerator` knows two schema names, and `DefaultTypeGenerator::CreateDefaultEntry` works only in the default schema.
4. If nothing is found, the same lookup runs once more and throws. `CreateMissingEntryException` first collects the names of attached databases, schemas and types for its hint.

**Order, for a catalogue and a schema name:** step 1 returns at once. `Catalog::GetCatalogEntry` compares with the temporary and the system catalogue, then uses the same `GetDatabase`. If it gives null, the second lookup throws in `Catalog::GetCatalog`. The schema is never looked at.

| Can any step | Answer |
|---|---|
| attach or open a database or a file | No. No function on this way takes a path or calls `AttachDatabase`. An unknown name ends in a null from the map |
| load or install an extension | No, for two separate reasons. `Catalog::AutoLoadExtensionByCatalogEntry` is on the way when nothing is found, but it acts only if `AutoloadKnownExtensionsSetting` is on, and `CONFIGURE_SQL` sets `autoload_known_extensions=false` and `autoinstall_known_extensions=false`. It also asks by the type's name, `date`, never by the schema or catalogue name, and `EXTENSION_TYPES` holds only `json` and `inet` |
| call something a user registers | No. The built-in row is `{"date", LogicalTypeId::DATE, nullptr}`, so it has no bind function. `ReturnAndCallback` calls a callback only if one is set; I did not search who sets one |
| reach another type named `date` | Not on the engine's connections. They are opened with `Connection::open_in_memory()`. My search of engine/src for `ATTACH`, `CREATE TYPE`, `CREATE SCHEMA`, `SET search_path`, `LOAD` and `USE` in the usual capitals found no product line |

**A name like a file's.**
- `"no-such-file.db".main.date`: the whole string is a key asked of the map. It is not there, and the bind is refused with the "Catalog … does not exist!" message.
- `"no-such-file.db".date`: asked as a database, then as a schema of the default database, then refused.
- Neither string reaches a file system function on this way.

**Leads for the reviewer's run:** `nosuchcat.main.date`, `"no-such-file.db".main.date`, `"no-such-file.db".date`, the same two with the name of a file that does exist, `memory.date` and `temp.date`. By reading, the last two are admitted as the library's own `date`.

## 3. Whether the piece needs more

**Nothing more is needed** for docs/09 to be true and whole on this point, once the words of section 1 stand.

Two remarks, neither of which blocks:
- **Documentation.** The doc comment of `bind_admit` in engine/src/predicate.rs says that what stands in the text and was not walked is a part that the library drops, and that it is dropped again at the bind. The name before `date` in a cast is not walked either, and it is looked up at the bind. The comment is incomplete in the way docs/09 was. Amendment 6 item 6 is invalid if a product line changes, so whether a comment line may go in is for the advisor.
- **For the record.** That a name reaches only the library's own `date` also rests on the pool's connections holding no other type of that name. This is true today, and no filter can change it. It holds of a plain `DATE` as much as of a qualified one, so these words do not have to carry it. A later piece that attaches a database, or creates a type, on a pool connection must look at it again.

**To the human:** nothing. I found no way by which such a name reaches more.

## Not read, not run
- Nothing was run. The new row of T10 has no result yet.
- Not read in the library: `MetaTransaction::UseDatabase`, `CatalogSet::GetEntry`, `AttachedDatabase::GetCatalog`, the transform of a function call or of `TREAT` (I lean on T10 and both gates), and replacement scans.
- Not read in the form: anything but Amendment 6. Of the human's approval I read the filed message, not the draft it approves.
- `CONFIGURE_SQL` was read in D:/wt/read-main-fa2ee412.
- The work took 38 calls, against the bound of about 30.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-the-four-clauses-on-a-schema-name-short-read-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. The custodian compared by script the new text of section 1 with the fence of ADV-2026-12-26-38: the same bytes.**
