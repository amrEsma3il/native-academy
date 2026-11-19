# Part C, C17 `android/resources-locales-rtl` (2026-11-18)

Repo reads only (`grep`/`sed`); nothing in the repo was written, and no Flutter or Gradle command ran in it. The repo-side facts are in the `locale_resources_usage` snapshot key (counts and names, with the source commands).

## Disk

Free space at start about 9 GB (above the 3 GB stop line). After the emulator ran it fell to about 4.8 GB; I deleted only my own overlay files and scratch builds and reached about 7.9 GB, and it read 9.2 GB at the end (other activity on the machine contributes). Older, unattributed overlay files remain in the Android temp folder (one about 4.5 GB, `emulator-x9RNCN.qcow2`, and others): not mine, left for the owner to decide. Nothing under `~/.gradle` or `~/.android` was touched. The lab package was uninstalled, the emulator was killed, and `pgrep -fl qemu` shows no process.

## Lab

Scratch project `c17lab` in the scratchpad: AGP 8.13.2, Kotlin 2.3.20, Gradle 8.14.6, compileSdk 36, minSdk 24, `--offline --no-daemon`. A plain framework Activity (androidx could not resolve offline, so Compose and AppCompat paths are docs only). Build types `debug` and `rtloff` (manifest placeholder `rtl` true/false). Resources: `values`, `values-ar`, `values-ar-rEG`, `values-b+ar+SA`, `values-ldrtl`, `values-night`, `values-fa` (added after the first fa run), a layout with `fitsSystemWindows`, two vector arrows (one `autoMirrored`).

Emulator: API 37, headless, every command `-s emulator-5554`. Original settings (night mode, app locales) were recorded and restored; the app locale was cleared with `cmd locale set-app-locales <pkg>` with no `--locales`.

## Real results (logs in the scratchpad, tag `C17LAB`)

- Resolution: with `ar-EG` the `greeting` text came from `values-ar-rEG` and `dir_name` from `values-ar`; with `ar-AE` both came from `values-ar`. `aapt2 dump resources` showed `values-b+ar+SA` as `ar-rSA`; `aapt2 dump badging` listed `ar`, `ar-EG`, `ar-SA`.
- Positional args: `getString(price_line, "tea", 25)` gave `tea costs 25 riyals` (en) and `25 ريالًا ثمن tea` (ar).
- Plurals, ar: 0 zero, 1 one, 2 two, 3 few, 10 few, 11 many, 25 many, 99 many, 100 other, 101 other, 102 other, 103 few, 111 many. en: 0 gave `0 books` (the `zero` item was ignored), 1 `1 book`, 2 `2 books`.
- Per-app locale (`cmd locale set-app-locales`): `ar` gave configuration list `ar,en-US`, default `ar`; `ar-EG` gave `ar-EG,en-US`; both recreated the Activity in the same process (two `onCreate` lines, same pid). `fr` (no `values-fr`) read `en-US,fr`; `fa` before `values-fa` read `en-US,fa` and LTR; after `values-fa`, `fa,en-US` and RTL. `fr` and `fa` were accepted though not in `locale_config.xml`; whether Settings would show them was not tested.
- Digits (`NumberFormat` of 1234567.5): en and ar `1,234,567.5`; ar-EG and ar-SA Arabic-Indic; ar-AE Western; fa Persian; `ar-u-nu-latn` Western; `en-u-nu-arab` Arabic-Indic. macOS Foundation (`chars.swift`) gave the same split.
- RTL: with `supportsRtl=true` and app locale `ar`: configuration RTL, root view RTL, `start` box at x 299 to 395 dp, `left` box 16 to 112 dp, `paddingStart` 40 landed on the right. With `supportsRtl=false`: configuration RTL, root view LTR, `start` box at 16 to 112 dp, `paddingStart` landed on the left. Arabic text stayed right-aligned (text direction follows the characters).
- `-ldrtl` precedence: with `fa`, a string present only in `values-ldrtl` and `values` came from `values-ldrtl`; with `ar`, where `values-ar` also had it, `values-ar` won.
- Night: `cmd uimode night yes` recreated the Activity; `mode_name` changed from `light resources (values/)` to `night resources (values-night/)`, `card_bg` from `#fffff6d6` to `#ff10141f`. Restored with `night no`.
- Screenshots (540 px, no personal data): `android-locale-ar-light.png`, `android-locale-ar-night.png`, `android-locale-rtl-off.png`.
- Flutter twin (`l10n_lab_test.dart`, scratch project, `flutter test`): `basicLocaleListResolution` with `[ar, en]` gave ar-SA to ar, en-GB to en, fr to ar, fa to ar, `[fr, en]` to en. `ThemeMode.system` followed platform brightness only after `pumpAndSettle()`.
- Swift: `LocaleLab.swift` typechecked in Swift 5 and 6 modes (not run); `chars.swift` ran on macOS.

## Docs-only (marked with `<Verify />` in the lesson)

`res/font` and downloadable fonts (no font file shipped); `generateLocaleConfig`; the Settings screen reading `localeConfig`; `BidiFormatter`; `AppCompatDelegate.setApplicationLocales` and Compose `stringResource`/`pluralStringResource`; `translatable="false"`; the `cmd locale` command (works, undocumented on opened pages); the locale list reorder rule; Apple language-selection pages.

## Pages opened

The Android pages listed under Further reading in the lesson (providing-resources, string-resource, app-languages, LocaleManager reference, languages and cultures training page, application-element, fonts-in-xml, downloadable-fonts, darktheme, NumberFormat reference) and the Flutter internationalization and custom-font pages.

## Concepts and keys

New ids in `src/data/concepts/theming.yaml`: `resource-resolution`, `per-app-locale`, `numbering-system`, `font-resource`, `auto-mirrored-drawable`; five existing concepts patched (`localized-strings`, `plural-forms`, `layout-direction`, `dark-mode`, and one more, all pointing at this lesson). Snapshot key: `locale_resources_usage` in `src/data/repo-snapshot.yaml`.

## Checks

`node scripts/check-all.mjs` 9/9; `npx astro check` 0 errors; both files compile with `@mdx-js/mdx`. Curriculum C17 set to `done`; `npm run content-map` run.
