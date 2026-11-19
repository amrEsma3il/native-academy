# Part C, C11 `android/compose-modifiers-layouts` (2026-11-17)

Repo reads were read-only at HEAD `bd0bed1` on `feature/smart-khatmas` (grep counts and two files read, commands in the snapshot key `layout_widget_usage`). Nothing was written outside `_study/native-academy/` and the scratchpad; no Flutter or Gradle command ran in the repo.

## Pages opened (cited only these)

| URL | Result |
|---|---|
| developer.android.com/develop/ui/compose/layouts/constraints-modifiers | 200; modifiers as wrapper nodes, three-step layout, bounded/unbounded/exact constraints, size, requiredSize, width/height, sizeIn, the six examples (fillMaxSize.size, wrapContentSize, clip/padding/size, requiredWidth, widthIn, requiredSizeIn) |
| .../compose/modifiers | 200; "order of modifiers matters" with the clickable/padding example, scope safety (weight, matchParentSize), weight 2:1 in a 210 dp row (140 and 70), "ordered, immutable list", extracting modifiers |
| .../compose/layouts/basics | 200; Row, Column, Box, Arrangement, Alignment, Spacer, Card with elevation |
| .../compose/layouts/custom | 200; "Compose UI does not permit multi-pass measurement", the layout modifier and Layout composable, firstBaselineToTop, MyBasicColumn, LocalLayoutDirection, place versus placeRelative |
| .../compose/layouts/intrinsic-measurements | 200; measuring twice throws; IntrinsicSize.Min and Max; asking does not measure twice |
| docs.flutter.dev/ui/layout/constraints | 200; "Constraints go down. Sizes go up. Parent sets position." |
| api.flutter.dev: Expanded-class, Flexible-class (default FlexFit.loose), BoxConstraints-class (tight/loose), IntrinsicHeight-class (relatively expensive, speculative layout pass, O(N²) worst case), OverflowBox-class, Directionality-class, EdgeInsetsDirectional-class, Padding-class, SizedBox-class | 200 |
| Apple DocC JSON (cited by the human URL, D-009): swiftui/view/padding(_:_:) (iOS 13.0; "the order in which you apply modifiers matters"), view/frame(width:height:alignment:), view/layoutpriority(_:) (iOS 13.0), layout (iOS 16.0), proposedviewsize (iOS 16.0), environmentvalues/layoutdirection (iOS 13.0), layoutdirection, zstack, spacer | 200 |
| developer.android.com/develop/ui/compose/layouts/alignment, layouts/material, layouts/modifier-order | 404, not cited |
| developer.android.com/develop/ui/compose/components/card | 200 as a status check only, not read, not cited |

## Real (built, run or measured)

Lab project (scratchpad `c11lab`, copied from C10's `c10lab`): AGP 8.13.2, Kotlin 2.3.20 with the Compose compiler plugin, Gradle 8.14.6 (offline, the C9 scratch `GRADLE_USER_HOME`), compileSdk 36, minSdk 24, BOM 2025.12.01, `activity-compose` 1.12.0, `android:supportsRtl="true"`. One `MainActivity` picks an experiment from the intent extra `exp` (`order`, `click`, `constraints`, `weight`, `rtl`, `custom`, `twice`, `intrinsic`, `tile`) and an optional boolean `rtl`. A helper `Modifier.probe(name)` wraps `onGloballyPositioned` and logs size and `positionInRoot` in dp (px / `LocalDensity.density`) once per change, tag `LayoutLab`. Builds: `assembleDebug` 1 m 31 s, then 1 m 24 s after adding the `c7` case; both BUILD SUCCESSFUL. Emulator `Medium_Phone_API_37.0` (Android 17), headless, `-read-only -no-snapshot -gpu swiftshader_indirect`, 1080 x 2400 px, density 420 (2.625), every adb command with `-s emulator-5554`; logcat filtered to the tag `LayoutLab`.

Logs kept in the scratchpad (`c11logs/`); values quoted in the lesson:

- order: `A.0` 92.2x92.2 at (8, 96); `A.1`, `A.2`, `A.3` 60.2x60.2 at (24, 112); `B.0`, `B.1` 92.2x92.2 at (8, 212.2); `B.2`, `B.3` 60.2x60.2 at (24, 228.2). A probe sees the node from its position inward.
- click: `CA.clickable` 128.0x128.0 at (8, 96), `CB.clickable` 80.0x80.0 at (32, 288); `uiautomator dump` bounds [21,252][357,588] (336 px) and [84,756][294,966] (210 px). Taps (px): (45, 420) in A's padding gave `click A -> 1`; (45, 861) in B's padding gave nothing; (189, 861) inside B gave `click B -> 1`. (The first launch showed a "System UI isn't responding" dialog because the emulator was slow; dismissed with Wait, and `hide_error_dialogs` set for the lab and deleted afterwards.)
- constraints (300 x 200 dp container, `verticalScroll` column so all cases are laid out): c1 `fillMaxSize().size(50)` 300.2x200.0; c2 `fillMaxSize().wrapContentSize().size(50)` 49.9x49.9 at (133.3, 395.0) in a container at (8, 320), i.e. (125.3, 75); c3 `requiredWidth(400).height(100)` 400.0x100.2 at x = -41.9 in a container at x = 8 (-50 relative; the probe before it printed the same); c4 `widthIn(100, 400).heightIn(max = 100).fillMaxSize()` 300.2x100.2; c5 `size(100).size(50)` 100.2; c6 `size(50).size(100)` 49.9; c7 a `Row` with a `requiredWidth(400)` child then a 20 dp sibling: sibling at x = 308.2 (container at 8, so 300.2 from the container's edge), size 0.0x20.2. A bare `size(100)` child of the container `Box` measured 100, so a `Box` gives loose constraints.
- weight (210 dp rows): w1 139.8 and 70.1; w2 fixed 60.2, then 49.9 and 99.8; w3 `weight(1f, fill = false)` 30.1 and `weight(1f)` 105.1; w4 no weights 30.1 and 49.9.
- custom: `MyBasicColumn` with 20, 30 and 10 dp children: y = 96.0, 116.2, 146.3, column 395.4x60.2. `firstBaselineToTop(32.dp)` text at y = 194.7, `padding(top = 32.dp)` text at y = 212.2 (both 59.0x24.0): 17.5 dp apart.
- twice (a `Layout` calling `measure` twice on one child): logcat `first measure ok 26`, then crash buffer `FATAL EXCEPTION: main`, `java.lang.IllegalStateException: measure() may not be called multiple times on the same Measurable. If you want to get the content size of the Measurable before calculating the final constraints, please use methods like minIntrinsicWidth()/maxIntrinsicWidth() and minIntrinsicHeight()/maxIntrinsicHeight()`; no `second measure ok` line. (The process id in that log is not recorded in the lesson.)
- intrinsic: `i1` row with `height(IntrinsicSize.Min)` 240.0x152.4, text1 110.9x24.0, divider 1.1x152.4, text2 111.2x144.0 (six lines at 24 dp); `i2` row in a 300 dp parent without it: row 240.0x300.2, divider 1.1x300.2.
- rtl (three runs: left to right; `rtl` extra forcing `LayoutDirection.Rtl`; the app locale set to `ar` with `adb shell cmd locale set-app-locales dev.example.layoutlab --user 0 --locales ar`, the Activity relaunched, then cleared with `--locales ""` and read back as `[]`): left to right r1 first 8.0 / second 48.0, r2 TopStart 8.0 / TopEnd 373.3, r3 `padding(start = 20)` 28.2 / `absolutePadding(left = 20)` 78.5, r4 `placeRelative` 8.0 / `place(60.dp, 0)` 68.2; right to left (forced and Arabic locale gave identical lines) r1 first 363.4 / second 323.4, r2 373.3 / 8.0, r3 353.1 / 323.0, r4 373.3 / 68.2. Header line printed by the app read `dir=Rtl` in the Arabic locale run.
- tile (`FeatureTile`, three in a `Row` with `spacedBy(16.dp)`, 8 dp screen padding, `weight(1f)` and `aspectRatio(5f / 3.2f)`): row 395.4x77.7, tiles 121.1x77.7 at x = 8, 145.1, 282.3; the third label (an ellipsized long name) 121.1x24.0.
- Screenshots (`adb exec-out screencap -p`, cropped below the status bar with `sips`, resized to 720 px wide, saved as `src/assets/lessons/compose-layout-order.png`, `compose-layout-rtl.png`, `compose-layout-tile.png`): order, the Arabic-locale RTL run, and the tile row; no personal data on screen.
- The emulator system process restarted once during the second install (uptime 14 min at the next check, a `DeadSystemException` in the crash buffer for the lab app); the package survived and all numbers above were read after it, on a fresh launch each time.

Flutter twin (`c11flutter`, `flutter create`-style minimal project with `flutter_test`, Flutter 3.44.9, test surface 411 x 1400 at devicePixelRatio 1): `flutter test test/layout_test.dart` 7 passed; `flutter analyze` only `avoid_print` infos (16). Output quoted in the lesson: A background 60.0x60.0, B 92.0x92.0; `SizedBox(50)` in a tight 300x200: 300.0x200.0; `Center`: 50.0x50.0 at (125.0, 275.0) in a column (the 275 includes the 200 of the box above); `OverflowBox(minWidth: 400, maxWidth: 400)`: 400.0x200.0 at (-50.0, 400.0); `Expanded(flex: 2)` and `Expanded` 140.0 and 70.0; 60 + 1 + 2: 50.0 and 100.0; `Flexible(loose)` 30.0 and `Expanded` 105.0; no flex 30.0; intrinsic divider 1.0x162.0 against 1.0x300.0 stretched (test font); LTR `PositionedDirectional` start (0, 40), end (381, 40); RTL start (381, 40), end (0, 40), `Positioned(left: 0)` (0, 40); `EdgeInsetsDirectional.only(start: 20)` child at x = 20 (LTR) and 361 (RTL), `EdgeInsets.only(left: 20)` child at 70 and 331; `GridView.count` (`crossAxisCount: 3`, `childAspectRatio: 5 / 3.2`, `crossAxisSpacing: 16`) in a 395.4 wide box: tile 121.1x77.5, second tile at x = 137.1.

Swift twin (`c11swift/LayoutLab.swift`: `OrderLab`, `PriorityLab`, `DirectionLab`, `BasicColumn: Layout`, `FeatureTile`): `swiftc -typecheck -parse-as-library -target arm64-apple-ios17.0-simulator` with `-swift-version 5` and `6`, Swift 6.2.4: exit 0, no output. Not run.

Concept rows: new `layout-constraints`, `flex-weight`, `custom-layout`, `intrinsic-size` in `src/data/concepts/ui.yaml`; `linear-layout`, `overlay-layout`, `styling-chain` re-verified (verified_on 2026-11-17, sources added; `styling-chain` notes rewritten with the lab results); `layout-direction` (theming.yaml) reused unchanged. Snapshot key: `layout_widget_usage`. Repo facts (read-only, HEAD bd0bed1): SizedBox( 630 lines in 139 files, Container( 262/101, Column( 258/119, Row( 241/106, Padding( 168/91, Expanded( 160/75, Stack( 45/33, DecoratedBox( 24/16, ConstrainedBox( 17/15, Align( 17/15, Positioned( 17/8, Flexible( 9/6, Spacer( 9/8, LayoutBuilder( 5/5, IntrinsicHeight( 4/3, IntrinsicWidth( 1/1; EdgeInsetsDirectional 64/31, AlignmentDirectional 32/20, PositionedDirectional 17/10; `EdgeInsets.only(left:` 4, `EdgeInsets.only(right:` 4, `Alignment.centerLeft` 2, `Alignment.centerRight` 2; screenutil suffixes on 1659 lines in 121 files; `FeatureItem` 76 lines and `FeaturesGridView` (`GridView.count`, crossAxisCount 3, childAspectRatio 5 / 3.2, crossAxisSpacing 16.w, mainAxisSpacing 14.h, padding zero).

## Docs-only or unverified (labelled in the lesson text and with a verify badge)

- Why the size probe printed the content (400 at x = -50) for a `requiredWidth(400)` child while the parent was told 300 (the sibling test shows 300); not investigated.
- Cost of intrinsics on either side (Flutter's docs say relatively expensive and O(N²) worst case; Compose's page says it does not measure twice); no timing was measured.
- That Flutter reports a misplaced `Positioned` or `Expanded` at run time (stated from memory, with a verify badge); Flutter's InkWell/Padding tap-area order (not run); Flutter's `ConstrainedBox` as the `widthIn` counterpart (not run); the Flutter custom-layout counterparts (`RenderBox`, `CustomMultiChildLayout`) beyond their names.
- `Card`, `Surface`, Material elevation, and the shadow and theme of `FeatureItem` (not built).
- SwiftUI: how the pieces size on screen, whether `Layout` may measure a subview more than once with different proposals, what the `aspectRatio` tile measures; the file was only type-checked.
- Behaviour on other Compose, Flutter or Android versions, other densities (decimals change, pattern should not), and fonts other than the emulator default and the Flutter test font (the 162 and 152.4 numbers are font dependent).
- The lab tile uses a plain square for the icon and no real fonts, colours or shadow.

## Failures and surprises

- First `-avd Medium_Phone` failed: the AVD name is `Medium_Phone_API_37.0` (the earlier notes call it `Medium_Phone`).
- The first Dart test run overflowed a column and drew the RTL positions against an 800 wide default surface; fixed by setting a 411 x 1400 surface per test and removing the unused helpers.
- After the second install the emulator's system process restarted (see above); one launch logged nothing for about a minute until the system settled.
- A mid-lesson bidi check failed on 15 RLM marks I had typed next to code spans in the Arabic file; removed, all 9 checks pass.

## Cleanup (confirmed)

- Lab package `dev.example.layoutlab` uninstalled (`pm list packages` 0 lines); `/sdcard/c11.xml` removed.
- Emulator settings: night mode `no` (before and after, never changed), `font_scale` 1.0 (never changed), no display size or density override, `hide_error_dialogs` deleted (reads `null`, originally `null`), app locale cleared (`[]`).
- `adb emu kill`; afterwards `pgrep -f qemu-system` returns 0 and no device is listed.
- `gradle --stop` with the scratch `GRADLE_USER_HOME`: 1 daemon stopped; no process using `c9-guh` remains.
- No physical phone was attached during this lesson; every adb command used `-s emulator-5554`.
- The temporary MDX compile script was copied into `native-academy/` for one run and deleted.
