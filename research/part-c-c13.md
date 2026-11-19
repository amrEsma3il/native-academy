# Part C, C13 `android/compose-lists-pagers` (2026-11-17)

Repo reads were read-only at HEAD `bd0bed1` on `feature/smart-khatmas` (grep counts and three files read: `moshaf_view.dart`, `layout.dart`, `khatma_schedule_view.dart`; commands in the snapshot key `list_and_pager_usage`). Nothing was written outside `_study/native-academy/` and the scratchpad; no Flutter or Gradle command ran in the repo.

## Pages opened (cited only these)

| URL | Result |
|---|---|
| developer.android.com/develop/ui/compose/lists | 200, no redirect; LazyListScope DSL, grids (Fixed, Adaptive), cache window default prefetch, content padding and spacing, item keys (Bundle-saveable type), animateItem, sticky headers, reacting to scroll position (derivedStateOf, snapshotFlow), scrollToItem and animateScrollToItem (suspending), Paging pointer, tips (0 px items, nested same-direction scroll with the IllegalStateException, several elements in one item), contentType (Compose 1.2), "measure in release with R8" |
| developer.android.com/develop/ui/compose/layouts/pager | 200, no redirect; HorizontalPager and VerticalPager, lazy composition, "load more pages offscreen" (names the parameter `beyondBoundsPageCount`), scrollToPage and animateScrollToPage, currentPage, settledPage, targetPage, indicator, currentPageOffsetFraction, PageSize, contentPadding. It says nothing about layout direction. |
| developer.android.com/develop/ui/compose/lists-sticky | 404, not cited |
| api.flutter.dev: ListView.builder, ListView (default constructor page), ListView-class, PageView-class, PageController-class, PageStorageKey-class, SliverPersistentHeader-class, ValueKey-class, ScrollController-class | 200, no redirect; quotes used: builder "called only for those children that are actually visible", the default constructor "appropriate for ... a small number of children", PageStorageKey "persist the widget state in storage after the destruction and restored when recreated", PageController `keepPage`, SliverPersistentHeader `pinned` |
| Apple DocC JSON (cited by the human URL, D-009): swiftui/lazyvstack (iOS 14.0; "doesn't create items until it needs to render them onscreen"), swiftui/foreach (iOS 13.0; elements must be Identifiable or take an id key path), swiftui/scrollviewreader (iOS 14.0), swiftui/pagetabviewstyle (iOS 14.0), swiftui/view/scrolltargetbehavior(_:) (iOS 17.0), swiftui/pinnedscrollableviews (iOS 14.0), swiftui/view/scrollposition(id:anchor:) (iOS 17.0), swiftui/list (iOS 13.0), swiftui/scrollviewproxy/scrollto(_:anchor:) (iOS 14.0) | 200; availability read from the metadata |

## Real (built, run or measured)

Lab project (scratchpad `c13lab`, copied from C11's `c11lab`): AGP 8.13.2, Kotlin 2.3.20 with the Compose compiler plugin, Gradle 8.14.6 (offline, the C9 scratch `GRADLE_USER_HOME`), compileSdk 36, minSdk 24, BOM 2025.12.01, `activity-compose` 1.12.0. Foundation 1.10.0 (from the cached `foundation-android-1.10.0` aar; `javap` on its `classes.jar`: `LazyListScope.stickyHeader`, `items(int, key, contentType, content)`, `LazyListState.scrollToItem(int, int)`, `animateScrollToItem(int, int)`, `HorizontalPager` with the page-count parameter and a `beyondViewportPageCount`-named argument that compiled). One `MainActivity` picks an experiment from an intent extra (`--es exp count|nested|grid|keys|state|derived|sticky|pager`, `--ez eager|ctype|keyed|plain|direct|reverse|rtl`, `--ei beyond`), content inside `safeDrawingPadding()`. Builds: five `assembleDebug` runs; the first failed on a Kotlin `if`/trailing-lambda parse in `KeysLab` and then on a mistaken `items as gridItems` alias (member `items(count)` of `LazyGridScope` needs no import).

Emulator `Medium_Phone_API_37.0` (Android 17), headless, `-read-only -no-snapshot -gpu swiftshader_indirect`, every adb command with `-s emulator-5554`; logcat filtered to the tag `ListLab` (crash buffer for the exception). Logs in the scratchpad `c13logs/`:

- count (1000 rows, `key = { it }`): at start `entered=18 left=0 alive=18 created=18`; after five swipes (540,1800 to 540,600, 150 ms) `entered=45 left=21 alive=24 created=45`, first row `Item 26`. Eager `Column(verticalScroll)`: `entered=1000 alive=1000 created=1000`, first frame 15251 ms; lazy first frame 1467, 2041, 2297, 2354, 2390, 3945, 4128, 4536 ms across runs.
- contentType: ten swipes with `contentType` `entered=89 left=65 alive=24`; without `entered=93 left=72 alive=21`. The counters do not separate them; the benefit is the docs' claim only.
- nested: crash buffer `FATAL EXCEPTION`, `java.lang.IllegalStateException: Vertically scrollable component was measured with an infinity maximum height constraints, which is disallowed. ...` (full text in `nested-message.txt`); the app process was gone.
- keys, tap `B -` then `insert` (new row `N4` at the top): `keyed=false` screen `N4 -, A X, B -, C -`; `keyed=true` `N4 -, A -, B X, C -`.
- state: `scrollToItem(500) done first=500`; `animateScrollToItem(300)` indices `500, 493, 400, 347, 341, 300` (second run `..., 308, 300`); after `cmd uimode night yes` (Activity recreated) `rememberLazyListState()` came back `firstVisible=300`, `remember { LazyListState() }` `firstVisible=0`. A first version launched the scrolls from a `LaunchedEffect` keyed on a flag it reset: the animate never logged completion and the plain run lost its jump; moved to `rememberCoroutineScope` in `onClick`, then everything above ran.
- derived (three swipes of 900 px): `derived reader` composed 2 times (`show=false` at first=0, `show=true` at first=7); `direct reader` 5 times (first=0, 2, 4, 6, 10; `show` turned true at 6).
- sticky (five groups of ten, `stickyHeader(key)`): initial `header g1 top=1575px`; after `scrollToItem(15, 20)`: `header g1 top=210px`, `header g2 top=1072px`, `first=15`; `uiautomator dump` shows `g1 item 3` at y=190..274 (the list starts at y=210). Screenshot (`adb exec-out screencap -p`, cropped 1700 px below the status bar with `sips`, resized to 720 px wide) saved as `src/assets/lessons/compose-lists-sticky.png`; it shows `Group 1` drawn over `g1 item 3` (no header background). No personal data on screen.
- pager (ten pages, `snapshotFlow { currentPage }`, `DisposableEffect` enter and leave logs): LTR `beyond=0`: start `page 0 enters`; finger 900 to 200: `page 1 enters`, `page 2 enters`, `currentPage=1`, `page 0 leaves`; finger 200 to 900: `page 0 enters`, `currentPage=0`, `page 1 leaves`, `page 2 leaves`. LTR `beyond=1`: start `page 0 enters`, `page 1 enters` (`report entered=2`); finger 900 to 200: `page 2 enters`, `page 3 enters`, `currentPage=1`, no leaves. Forced `LayoutDirection.Rtl`, real app locale `ar` (`cmd locale set-app-locales`, cleared with `--locales ""` and read back as `[]`) and `reverseLayout = true`: finger 900 to 200 stays on page 0, finger 200 to 900 goes to page 1.
- Not run: the lazy grid (`GridLab` compiled only).

Emulator rendering: after the first boot the emulator's app windows rendered black (Settings too; launcher fine) and taps did nothing; a restart (`emu kill`, boot 93 s) fixed it. Logs taken before the restart (the first black-screen attempts) were not used.

Flutter twin (`c13flutter`, `flutter_test`, Flutter 3.44.9, surface 411 x 800 at devicePixelRatio 1): `flutter test test/lists_test.dart` 8 passed; `flutter analyze` No issues found. Output (`c13logs/flutter.txt`): `ListView.builder` built=22 at start, after five 600 px drags built=85 disposed=57 alive=28; `ListView(children:)` of 1000 prebuilt widgets built=22; `SingleChildScrollView + Column` built=1000; `itemExtent: 48` built=22; `ListView` in a `Column` without `Expanded`: `Vertical viewport was given unbounded height.` (14 reports); keyed=false `[N4 -, A X, B -, C -]`, keyed=true `[N4 -, A -, B X, C -]`; PageView (finger right to left, then left to right): LTR `1.0, 0.0`; `Directionality(rtl)` `0.0, 1.0`; LTR with `reverse: true` `0.0, 1.0`; rtl with `reverse: true` `1.0, 0.0`.

Swift twin (`c13swift/ListLab.swift`: `LazyVStack` with `ForEach(Identifiable)`, `pinnedViews: [.sectionHeaders]`, `ScrollViewReader`, `TabView` page style, `scrollTargetBehavior(.paging)` with `scrollPosition(id:)` and a forced `layoutDirection`): `swiftc -typecheck -parse-as-library -target arm64-apple-ios17.0-simulator` with `-swift-version 5` and `6`, Swift 6.2.4: exit 0, no output. Not run.

Concept rows: `lazy-list` and `pager` rewritten (verified_on 2026-11-17, notes with the lab numbers; the earlier unverified `since` for Compose removed), new `list-item-key`, `list-scroll-state`, `sticky-header`, `nested-scroll-constraints` in `src/data/concepts/ui.yaml`; `layout-direction` reused. Snapshot key: `list_and_pager_usage`.

## Docs-only or unverified (labelled in the lesson text and with a verify badge)

- What `contentType` buys (the counters could not show it); the lazy grid (built, not run); whether the repo's list rows have keys (three `ValueKey` uses read, all test or search keys) and whether its six `shrinkWrap: true` lists are long.
- Flutter scroll restoration with `PageStorageKey` or `keepPage` in a real Activity recreation (not run; only the docs sentences quoted).
- A Compose pager under a forced direction inside an LTR app, and Compose `reverseLayout = true` inside a forced RTL (each only run alone); the Mushaf sketch (`index + 1`, no `reverseLayout`) is my reading, not a build.
- `settledPage` as the counterpart of Flutter's `ScrollEndNotification` (my reading of the pager docs; not tested).
- The pager docs' parameter name `beyondBoundsPageCount` against the compiled `beyondViewportPageCount`; whether the old name still compiles was not tried.
- A `LazyColumn` equivalent of `itemExtent`; Paging 3 (docs pointer only); the 0 px item and several-elements-per-item warnings (docs only).
- Every SwiftUI behaviour (type-checked only); all timings (software emulator, one run each); behaviour on other Compose, Flutter or Android versions.

## Failures and surprises

- The first Compose build failed twice (Kotlin parse of a trailing-lambda `if`; a wrong alias for the grid `items`), then the first run's taps did nothing because the top buttons sat under the edge-to-edge status bar: added `safeDrawingPadding()`.
- The emulator's rendering wedged once (black windows, no input response) and needed a restart.
- A first lab design launched `scrollToItem` and `animateScrollToItem` from a `LaunchedEffect` keyed on the flag it reset; it cancelled its own scroll.

## Cleanup (confirmed)

- Lab package `dev.example.listlab` uninstalled (`pm list packages dev.example` 0 lines); `/sdcard/c13.xml` removed.
- Emulator settings: night mode `no` (restored and read back after each toggle), `font_scale` 1.0 (never changed), no display size or density override, `hide_error_dialogs` deleted (reads `null`, originally `null`), app locale cleared (`[]`, and the package is gone).
- `adb emu kill`; afterwards `pgrep -f qemu-system` returns 0 and no device is listed.
- `gradle --stop` with the scratch `GRADLE_USER_HOME`: 1 daemon stopped; no process using `c9-guh` remains.
- No physical phone was attached; every adb command used `-s emulator-5554` except the first `adb devices` listings (no serial written to any file).
- The temporary MDX compile script was copied into `native-academy/` for the checks and deleted.
