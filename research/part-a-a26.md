# Part A, A26: screen-density-and-scaling (research notes)

Date: 2026-11-13. Lesson pair: `fundamentals/screen-density-and-scaling` (en + ar).

## Sources opened (all fetched 2026-11-13)
- Android: training/multiscreen/screendensities (buckets, approx dpi, 3:4:6:8:12:16, 48 dp example, sp, nodpi, "next-best match"); guide/topics/resources/providing-resources (anydpi API 21, best match, prefers scaling down a larger image); guide/topics/resources/more-resources (dp and sp definitions); reference/android/util/DisplayMetrics (density, densityDpi, xdpi/ydpi, scaledDensity deprecated in API 34).
- Apple (DocC JSON, cited by human URL): uikit/uiscreen/scale, nativescale, nativebounds, bounds. The HIG Images page was NOT reached and is not cited.
- Flutter: api.flutter.dev FlutterView.devicePixelRatio, MediaQueryData.devicePixelRatio; docs.flutter.dev/ui/assets/assets-and-images (1.5x/2.0x/3.0x/4.0x, 1.8 -> 2.0x, 2.7 -> 3.0x).
- pub.dev/packages/flutter_screenutil (designSize default 360x690, .w/.h/.r/.sp, minTextAdapt, splitScreenMode).

## Snippets and labs run
- Android emulator (AVD Medium_Phone_API_37.0, headless, adb -s emulator-5554 only): `wm size` 1080x2400, `wm density` 420, `dumpsys display` (real 1080 x 2400; density 420), font_scale 1.0, `ro.sf.lcd_density` empty (only `qemu.sf.lcd_density` = 420). Override demo 560 / 280 / 160 then `wm density reset` (back to Physical density: 420). Emulator shut down with `emu kill`; `adb devices` empty afterwards.
- aapt2 36.0.0 + android-37.0 android.jar: 5 generated PNGs (48/72/96/144/192 px) in drawable-mdpi..xxxhdpi; `dump resources`; `--preferred-density xxhdpi` and `xhdpi` keep one file; `--preferred-density 420` rejected ("invalid density '420'"). Tool-version observation only.
- iOS: PlistBuddy on Xcode 26.3 (17C529) simulator device-type profile.plist (mainScreenScale/Width/Height): iPhone 17 Pro 3x 1206x2622; 17 Pro Max 3x 1320x2868; 16e 3x 1170x2532; SE (3rd gen) 2x 750x1334. Points are computed (pixels / scale), not read. No app built or run.
- Flutter 3.44.9 scratch project (flutter create --no-pub, outside the repo): `flutter test test/density_test.dart`, 4 tests passed. Ratios 2.625 / 3.5 / 3.0 / 2.0 gave logical sizes 411.43x914.29 / 308.57x685.71 / 402x874 / 375x667; 100 logical px = 262.5 / 350 / 300 / 200 physical px. `View.of(context)` agreed with `MediaQuery.of(context)`. The test sets the ratios by hand; it did not read a real device.
- Files: scratchpad `a26/` (android_values.txt, android_override.txt, ios_profiles.txt, flutter_test_out.txt, density_test.dart).

## Docs-only or unverified (marked in the lesson)
- Kotlin DisplayMetrics snippet and Swift UIScreen snippet: docs-only, not compiled.
- Android user-facing "Display size" setting and its wording: not opened; flagged with Verify.
- Apple asset-catalog slot selection rule; when nativeScale differs from scale: not opened/stated; flagged with Verify.
- flutter_screenutil factors (0.98, 0.91, 1.00): arithmetic from the package description, not run.
- Tablet growth with screenutil and the soft look of a single 1x file: reasoning, labelled "our reasoning".
- Physical ppi of the glass: not measured.
- `ro.sf.lcd_density` empty and aapt2 messages: tool/image-version observations.

## Repo facts (read-only, HEAD ea4c12c)
Commands are in the snapshot key `density_usage` (git grep ScreenUtilInit lib/main.dart; git grep devicePixelRatio lib; git ls-files android/app/src/main/res; ios Assets.xcassets Contents.json; git ls-files assets for 2x/3x folders). designSize 411.5 x 867.5.

## Data added
- Concepts (ui.yaml): pixel-density, density-independent-units, asset-scale-variants (verify: [ios]). tap-target-size already existed.
- Snapshot key: density_usage.
