# Part C, C15 `android/compose-material3-theming` (2026-11-18)

Repo reads: HEAD `bd0bed1` on `feature/smart-khatmas`, read-only (`grep`/`sed` only). Nothing in the repo was written, no Flutter or Gradle command ran in it.

## Disk

Free space on the system volume at start 3.2 GB (above the 3 GB stop line). The build re-downloaded dependencies into a scratch Gradle home (`c9-guh`, about 0.9 GB). During the lab free space fell to about 300 MB (the emulator's overlay files in the Android temp folder plus the Gradle home); I deleted only my own scratch data (the scratch Gradle home, lab build folders, the two overlay files the run left), and free space recovered to 3.6 GB at the end (4.2 GB right after the emulator exited, then other activity on the machine). Nothing under `~/.gradle`, `~/.android` or the owner's data was touched. The lab APK is kept in the scratchpad as `c15-themelab.apk`.

## Lab

Scratch project `c15lab` (copied from `c14lab`): AGP 8.13.2, Kotlin 2.3.20 with the Compose plugin, Gradle 8.14.6, compileSdk 36, minSdk 24, BOM 2025.12.01 (Material 3 1.4.0, runtime 1.10.0), `activity-compose` 1.12.0; dependencies reduced to material3, ui, activity-compose. First build 8 min 26 s (dependency download) failed on three source errors (`Size` import, a composable read inside a `SideEffect` lambda, a composable call inside `runCatching`); fixed; later builds 44 s to 1 min 38 s with `--offline --no-daemon`. A third build added a `cust` extra, a fourth split the two providers (the first version put both locals in one provider, which hid the difference because the static local recomposed the whole content).

Emulator: `Medium_Phone_API_37.0`, headless, `-read-only -no-snapshot`, API 37; every adb command used `-s emulator-5554`. Slow: a first composition took about 20 s; one "System UI isn't responding" dialog appeared and was dismissed with its Wait button. Original settings recorded before the lab: night mode no, font scale 1.0, `hide_error_dialogs` null.

## Real results (logs in the scratchpad, `c15logs/`)

- Default light roles: primary #FF6750A4, onPrimary #FFFFFFFF, primaryContainer #FFEADDFF, onPrimaryContainer #FF21005D, secondary #FF625B71, tertiary #FF7D5260, error #FFB3261E, background and surface #FFFEF7FF, onSurface #FF1D1B20, surfaceVariant #FFE7E0EC, surfaceContainer #FFF3EDF7, surfaceContainerHigh #FFECE6F0, outline #FF79747E, outlineVariant #FFCAC4D0, inverseSurface #FF322F35, scrim #FF000000, surfaceTint #FF6750A4.
- Default dark: primary #FFD0BCFF, onPrimary #FF381E72, primaryContainer #FF4F378B, secondary #FFCCC2DC, background and surface #FF141218, outline #FF938F99, surfaceTint #FFD0BCFF.
- `lightColorScheme(primary = 0xFF1B6B4A)`: primary changed, onPrimary #FFFFFFFF, primaryContainer #FFEADDFF, onPrimaryContainer #FF21005D, secondary #FF625B71, surface #FFFEF7FF unchanged. Dark variant: onPrimary stayed #FF381E72, primaryContainer #FF4F378B, secondary #FFCCC2DC. Contrast ratios computed by me with the WCAG formula from the logged hex values (not a tool result): dark onPrimary #381E72 on #1B6B4A about 2.03; light #FFFFFF on #1B6B4A about 6.46; baseline dark #381E72 on #D0BCFF about 7.71; Flutter fromSeed dark #003823 on #8FD5AF about 7.74.
- Dynamic (API 37, the emulator's default wallpaper, not changed): light primary #FF4E5E8B, onPrimary #FFF9F8FF, primaryContainer #FFAFC0F4, secondary #FF595E72, background and surface #FFFAF8FE, outline #FF797A84; dark primary #FFBAC5EE, onPrimary #FF333F61, primaryContainer #FF465174, secondary #FFC0C6DD, surface #FF0D0E12, outline #FF73757F.
- Typography (15 styles) sizes/line heights in sp: display 57/64, 45/52, 36/44; headline 32/40, 28/36, 24/32; title 22/28, 16/24, 14/20; body 16/24, 14/20, 12/16; label 14/20, 12/16, 11/16; weights 400, with titleMedium, titleSmall, labelLarge, labelMedium, labelSmall at 500; family printed `FontFamily.SansSerif`.
- Shapes: RoundedCornerShape topStart 4, 8, 12, 16, 28 dp (extraSmall to extraLarge).
- CompositionLocal: three flips of a value under `compositionLocalOf`: `Reader(dynamic)` composed each time, the bystander did not; under `staticCompositionLocalOf`: reader and bystander both composed each time. `LocalBrandSafe` outside any provider logged the default #FF999999. Nested `MaterialTheme(colorScheme = ...copy(primary = #B00020))`: inner #FFB00020, outer text read #FF6750A4 (from a `uiautomator dump`). Missing provider with an `error(...)` default: FATAL EXCEPTION `java.lang.IllegalStateException: No Brand provided (compositionLocalOf)`, top frame `LabsKt.LocalBrandDynamic$lambda$0(Labs.kt:58)`.
- Screenshots taken with `adb exec-out screencap`: default light, default dark, dynamic light and dark (three kept, cropped to the top 1300 px and scaled to 540 px on the long side with `sips`, saved as `src/assets/lessons/compose-theme-default-light.png`, `-default-dark.png`, `-dynamic-dark.png`). They show a status-bar clock and no personal data. The dark screenshot shows light strips at the top and bottom; the lesson gives my reading (window background behind transparent system bars) and says the window was not inspected.
- Flutter twin (scratch project `c14flutter`, new `lib/theme_lab.dart` and `test/theme_lab_test.dart`; `flutter test`: 5 passed; `flutter analyze` only `avoid_print` infos in the test): `ThemeData().useMaterial3` true; baseline light primary #FF6750A4 onPrimary #FFFFFFFF; dark primary #FFD0BCFF surface #FF141218; `fromSeed(#1B6B4A)` light primary #FF246A4B onPrimary #FFFFFFFF primaryContainer #FFABF2CA secondary #FF4D6356 tertiary #FF3C6472 surface #FFF5FBF4 outline #FF707972, dark primary #FF8FD5AF onPrimary #FF003823 primaryContainer #FF005235 secondary #FFB4CCBC tertiary #FFA4CDDD surface #FF0F1511 outline #FF8A938C; `ThemeData().textTheme.bodyLarge?.fontSize` null while `Theme.of(context).textTheme` gave displayLarge 57 (1.12, 400), headlineMedium 28 (1.29), titleLarge 22 (1.27), bodyLarge 16 (1.5), bodyMedium 14 (1.43), labelSmall 11 (1.45, 500); a `ThemeExtension<Brand>` reader built once and a second time after the platform brightness changed to dark; a nested `Theme` gave inner #FFB00020; `extension<Brand>()` on a theme without it returned null.
- SwiftUI twin `c15swift/ThemeLab.swift` (EnvironmentKey, `@Environment(\.brand)`, `@Environment(\.colorScheme)`, a subtree override): `swiftc -typecheck -parse-as-library -target arm64-apple-ios17.0-simulator` with `-swift-version 5` and `6`, Swift 6.2.4, exit 0 both. Not run.

## Pages opened (all HTTP 200 on 2026-11-18)

- https://developer.android.com/develop/ui/compose/designsystems/material3 (three subsystems, Material Theme Builder, `isSystemInDarkTheme()`, dynamic color on Android 12 and above with the `SDK_INT >= S` pattern, Typography without `defaultFontFamily`, Shapes snippet with its own values)
- https://developer.android.com/develop/ui/compose/designsystems/anatomy (theme system classes, locals, defaults such as `Color.Unspecified`)
- https://developer.android.com/develop/ui/compose/designsystems/custom (extension properties, `ExtendedColors` with `staticCompositionLocalOf`)
- https://developer.android.com/develop/ui/compose/compositionlocal (`MaterialTheme` provides three locals, `compositionLocalOf` vs `staticCompositionLocalOf`)
- https://developer.android.com/develop/ui/views/theming/dynamic-colors (opened, status 200; used only as the dynamic color reference)
- https://developer.android.com/develop/ui/compose/system/system-bars (SDK 35 edge-to-edge enforced, `enableEdgeToEdge`)
- https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary (status 200 only)
- https://api.flutter.dev/flutter/material/ThemeData/useMaterial3.html (true by default, temporary flag), .../ColorScheme/ColorScheme.fromSeed.html (seed may not appear), .../ThemeExtension-class.html (copyWith, lerp), .../ThemeData-class.html, .../Theme-class.html (status 200)
- https://pub.dev/packages/dynamic_color (version 2.1.0 when read, publisher material.io, platforms Android, Linux, macOS, Windows; read only)
- Apple DocC JSON (D-009), cited by human URL: swiftui/environmentkey, swiftui/color, swiftui/font, swiftui/environmentvalues/colorscheme (iOS 13.0), swiftui/view/environment(_:_:) (opened, not cited).
- 404, not cited: developer.android.com/develop/ui/compose/designsystems/material3-themes and /develop/ui/compose/system/dark-theme.

## Concepts and keys

New in `theming.yaml`: `color-roles`, `type-scale`, `shape-scale`, `composition-local`, `dynamic-color`; rewritten and re-verified: `app-theme`, `seed-color-scheme` (both `verified_on: 2026-11-18`). Snapshot key added: `theme_setup` (counts only). Curriculum C15 set to `done`; `CONTENT_MAP.md` regenerated.

## Docs-only or unverified (each labelled in the lesson text)

Material Theme Builder output; partial `Typography`/`Shapes` replacement beyond the shown default; whether Compose animates between two schemes; `dynamic_color` (page read, not run); M3 Expressive; whether the light strips behind the system bars are the window background (reading, window not inspected); component-level colour defaults; the full `AppColors` port of 108 tokens (sketch); the three-way preference mapping (sketch, not compiled); SwiftUI behaviour (type-checked only). The docs statement that Compose offers no seed function is limited to "the page I read offers none"; I did not search the library's API.

## Cleanup (verified)

Lab package uninstalled (`pm list packages dev.example` empty); night mode no, font scale 1.0, `hide_error_dialogs` deleted and read back null; emulator killed (the headless qemu process lingered for about 30 s after `adb emu kill`, then exited; I sent it a termination signal once; afterwards no `qemu-system` process and no emulator in `adb devices`); the two overlay files this run left in the Android temp folder removed; no lab Gradle process remains (`--no-daemon` builds); scratch Gradle home and lab build folders deleted. No physical phone was attached; no serial or IP is in any file. Repo `git status --porcelain` empty, HEAD `bd0bed1`.
