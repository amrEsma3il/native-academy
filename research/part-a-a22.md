# A22 sql-fundamentals: research (verified_on 2026-11-13)

## Snippets run (scratchpad, outside the repo)
- sqlite3 CLI 3.43.2: schema, INNER and LEFT JOIN, IS NULL vs = NULL, foreign keys on/off, EXPLAIN QUERY PLAN (SCAN, SEARCH, primary key), .timer (about 0.024 s without index, under 1 ms with), file size with and without index (9,203,712 vs 6,119,424 bytes), transaction rollback (4 rows) and autocommit (5 rows), migration with user_version 0 to 1, DROP COLUMN, NOT NULL without default (error text), NOT NULL with DEFAULT (user_version 2).
- Python sqlite3 scratch timing: 2000 inserts, 2.809 s autocommit vs 0.007 s in one transaction (machine-specific).
- Dart 3.12.2 join_by_hand.dart, Kotlin 2.3.20 JoinByHand.kt, Swift 6.2.4 (modes 5 and 6) join-by-hand: identical output to the SQL.
- Swift bm.swift with SQLite3 (-lsqlite3), modes 5 and 6: identical output. Observed-only: the Swift 6 error for a top-level let of sqlite3_destructor_type (stated in the lesson as observed).
## Docs-only (not run)
Room/SQLiteOpenHelper, SwiftData/Core Data, sqflite/drift (no packages installed).
## Sources opened 2026-11-13
sqlite.org: about, lang_transaction, foreignkeys, pragma, lang_altertable, queryplanner, eqp, lang_createindex, optoverview, lang_select, c3ref/bind_blob, datatype3, lang_createtable, lang_expr, whentouse.
Android: training/data-storage/room, room/migrating-db-versions, room/defining-data, room/accessing-data, reference SQLiteOpenHelper.
pub.dev: sqflite, drift, hive. Apple (DocC JSON): swiftdata schemamigrationplan, versionedschema, model(), modelcontext, fetchdescriptor, foundation/predicate, coredata. OWASP SQL_Injection.
## Unconfirmed / flagged
- verify ios: db-index (SwiftData index declaration page not opened); sql-join ios (FetchDescriptor reading).
- verify flutter: db-migration (drift migration API not opened).
- Hive "no JOIN" not claimed; only "key-value database" per its page.
- ALTER COLUMN SET NOT NULL (SQLite 3.53.0) not run, not in lesson.
