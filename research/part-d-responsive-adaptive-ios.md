# Part D: lesson responsive-adaptive-ios (D12)

verified_on: 2026-11-13. Written by the lesson fork; the parent flips the status in curriculum.yaml and regenerates CONTENT_MAP.

## 1. Apple documentation read (DocC JSON, cited by the human URL, D-009)

All fetched on 2026-11-13 from `https://developer.apple.com/tutorials/data/documentation/<path>.json` (HTTP 200) and read; the HIG from `.../tutorials/data/design/human-interface-guidelines/layout.json`.

| Page | Availability read from the page | Used for |
|---|---|---|
| swiftui/viewthatfits | iOS 16.0, iPadOS 16.0, macOS 13.0, visionOS 1.0 | "first child whose ideal size on the constrained axes fits", `in: .horizontal`, both axes by default |
| swiftui/geometryreader | iOS 13.0 | "flexible preferred size to its parent layout" |
| swiftui/navigationsplitview | iOS 16.0 | two or three columns; collapse into a stack at narrow sizes (iPhone, iPad in Slide Over); visibility ignored when collapsed; preferredCompactColumn |
| swiftui/environmentvalues/horizontalsizeclass, verticalsizeclass | iOS 13.0 (back-deployed marks apply to macOS, tvOS, watchOS) | type `UserInterfaceSizeClass?`, factors (device type, orientation, Slide Over and Split View), "be prepared to handle size class changes while your app runs" |
| uikit/uiuserinterfacesizeclass | iOS 8.0 | cases unspecified, compact, regular (from the topic list) |
| uikit/uitraitcollection | iOS 8.0 | size class, display scale, layout direction; horizontalSizeClass, verticalSizeClass |
| uikit/nslayoutconstraint | iOS 6.0 | linear equation, priorities 1 to 1000, 1000 required, optional solved high to low, valid / ambiguous / conflicting |
| uikit/uilayoutpriority (+ required, defaultHigh, defaultLow, fittingSizeLevel) | iOS 6.0 for the constants | the three constants; raw values come from the lab log, not the page |
| uikit/uiview/contenthuggingpriority(for:), contentcompressionresistancepriority(for:), intrinsiccontentsize | iOS 6.0 | definitions quoted in the lesson |
| swiftui/view/safeareainset(edge:alignment:spacing:content:) (-4s51l vertical, -6gwby horizontal) | iOS 15.0 | "with its safe area increased by the same amount" |
| swiftui/view/ignoressafearea(_:edges:) | iOS 14.0 | "Expands the safe area of a view"; default avoidance |
| swiftui/view/safeareapadding(_:) | iOS 17.0 | "Adds the provided insets into the safe area of this view" |
| uikit/uiview/safeareainsets | iOS 11.0 | UIKit side |
| design/human-interface-guidelines/layout | n/a | sections Adaptability, Size classes, Guides and safe areas |

Responsive vs adaptive: the HIG Layout page text contains neither "responsive" nor "adaptive" (searched the JSON on 2026-11-13: 0 hits for both); the section is "Adaptability". The lesson says so and does not invent an Apple definition. Note: the page text has gaps where inline images or links were stripped by my extractor (for example "switch from a  to a "); the lesson does not rely on those words.

Flutter pages read (HTTP 200): docs.flutter.dev/ui/adaptive-responsive (responsive vs adaptive wording, quoted), /general (MediaQuery.sizeOf vs LayoutBuilder), api.flutter.dev LayoutBuilder-class, MediaQuery/sizeOf, SafeArea-class.

Not opened (404 on guessed DocC paths): uikit/uitraitchangeobservable and its registerForTraitChanges, uikit/uitraithorizontalsizeclass. The lesson does not mention registerForTraitChanges.

## 2. Snippets checked

- The lab app (Section 3) built with `xcodebuild`: AutoLayoutProbe.swift, Probe.swift, RootView.swift, NoteRow.swift, Note.swift. Only one warning was printed, from appintentsmetadataprocessor (no AppIntents dependency), unrelated.
- `snippets.swift` (environment value, safeAreaInset, safeAreaPadding, ignoresSafeArea, GeometryReader, bare NavigationSplitView with selection, and a UIKit view controller using registerForTraitChanges): `swiftc -typecheck -target x86_64-apple-ios17.0-simulator -swift-version 6` and `-swift-version 5` both PASS. The registerForTraitChanges part is NOT in the lesson (page not opened). The SafeAreaDemo and the NavigationSplitView snippets are compile-only.
- Dart: `lib/main.dart` and `test/adaptive_test.dart` in the scratch project `adaptive_ios_flutter_lab` (`flutter create --empty --platforms=ios`): `flutter analyze` no issues; `flutter test` 3 passed (printed output is in the lesson). Flutter 3.44.9, Dart 3.12.2. `flutter pub get` ran only inside that scratch project (flutter create / test do it); nothing in lnastaqim.

## 3. The lab (scratch, outside the repo)

Location: `<scratchpad>/ios_adaptive/AdaptiveLab`. Xcode 26.3 (17C529), Swift 6.2.4, host Darwin x86_64 (simulators are x86_64). Simulator runtime reports iOS 26.3.1 (the brief said 26.3). Deployment target 17.0, Swift 6 mode. The pbxproj is hand-written (objectVersion 77, file-system-synchronized group), code signing disabled. Build: `xcodebuild -project AdaptiveLab.xcodeproj -scheme AdaptiveLab -destination 'generic/platform=iOS Simulator' -derivedDataPath ../dd build` (a `platform=iOS Simulator,name=iPhone 17,OS=26.3` destination failed because the runtime is 26.3.1; the generic destination worked).

Devices used (existing only; none created or deleted): iPhone 17, iPhone 17 Pro Max, iPad Pro 11-inch (M5), iPad mini (A17 Pro). Also in the list but not used: iPhone 17 Pro, iPhone Air, iPhone 16e, iPad (A16), iPad Air 11 and 13, iPad Pro 13. No iPhone SE simulator exists.

Logged values (the app writes lab.log; host reads it with simctl get_app_container):

| Device | UIKit screen bounds (pt) | scale | SwiftUI h, v | GeometryReader | safe top/bottom |
|---|---|---|---|---|---|
| iPhone 17 portrait | 402 x 874 | 3.0 | compact, regular | 402 x 778 | 62 / 34 |
| iPhone 17 Pro Max portrait | 440 x 956 | 3.0 | compact, regular | 440 x 860 | 62 / 34 |
| iPhone 17 Pro Max landscape (requestGeometryUpdate after launch, "swiftui-change" line) | not logged | n/a | regular, compact | 832 x 420 | not logged |
| iPad Pro 11-inch portrait | 834 x 1210 | 2.0 | regular, regular | 834 x 1158 | 32 / 20 |
| iPad mini portrait | 744 x 1133 | 2.0 | regular, regular | 744 x 1081 | 32 / 20 |

UIKit trait raw values from the log: h=1 (compact), v=2 (regular) on the phones; h=2, v=2 on the iPads; idiom raw 0 (phone) and 1 (pad). `UILayoutPriority`: required 1000.0, defaultHigh 750.0, defaultLow 250.0.

Auto Layout probe (identical on iPhone 17 and iPhone 17 Pro Max): compression, button 751 over label 750, container 140: label 102, button 30. Compression, label 751 over button 750: label 132, button 0. Hugging, label 250 under button 251, container 400: label 362, button 30. Hugging, label 252 over button 251: label 170, button 222 (223 on the iPad launches; fractional frames).

iPad landscape: not captured. The same `requestGeometryUpdate` request produced a size change on the iPhone and none on the iPad simulator (no change line in the log, screenshot stayed portrait). Cause not investigated. Slide Over and Split View not run.

Screenshots: `simctl io screenshot` (PNG), status bar set with `simctl status_bar override --time 9:41 --batteryState charged --batteryLevel 100 --cellularBars 4 --wifiBars 3` and cleared afterwards on every device used (iPad clock shows the date in its own format; the iPhone has no network name). The landscape capture is the raw portrait framebuffer, rotated with `sips -r 270`. Resized with `sips -Z` to adaptive-ios-iphone17.png (322 x 700), adaptive-ios-landscape.png (1000 x 460), adaptive-ios-ipad.png (524 x 760), all under 75 KB. No device name beyond the public simulator model names, no UDID, serial or address appears in the lesson or images.

Detours: `simctl launch --stderr=<file>` produced no file (not investigated), so the app also writes its log into Documents; the first `ipadmini` log copy ran before the app had written and was repeated with a longer wait; boots took more than a minute each on this x86_64 host under load.

## 4. Repo facts (read-only, HEAD 85bc75e)

Snapshot key `safe_area_usage`: 28 `SafeArea(` calls in 28 files, 8 matches in 8 files for MediaQuery padding/viewInsets/viewPadding, `extendBody: true` once (layout.dart), Info.plist orientations, no hand-written layout code in ios/Runner (only Main.storyboard mentions FlutterViewController). Existing key `size_handling_usage` (from the Android lesson) is reused.

## 5. Unverified or docs-only

- NavigationSplitView automatic collapse at compact width: docs only, never run bare.
- iPad landscape, Slide Over, Split View, iPhone mirroring: not run.
- Flutter on a rotated iPhone or resized iPad window: not run.
- Whether size classes ever vary within one device beyond the rows observed.
- The reason for SwiftUI/UIKit design choices ("why ViewThatFits exists", "why safeAreaInset exists") are labelled as this lesson's reading.
- `registerForTraitChanges`: compiled only, page 404 on the guessed path, not in the lesson.
- Threshold of size classes: Apple's pages opened give none; the lesson says only that.

## 6. Files changed by this fork

- src/content/docs/en/ios/responsive-adaptive-ios.mdx and src/content/docs/ar/ios/responsive-adaptive-ios.mdx (code blocks identical)
- src/assets/lessons/adaptive-ios-iphone17.png, adaptive-ios-landscape.png, adaptive-ios-ipad.png
- src/data/concepts/ui.yaml: new rows view-that-fits, safe-area, auto-layout-priorities, navigation-split-view; the iOS cells (and sources) of window-size-class, adaptive-breakpoints, constraint-layout, canonical-layouts now filled from the checked pages; verify: [ios] removed from those four (kept verify: [flutter] where Flutter was not checked; size-qualified-resources and fold-posture untouched)
- src/data/repo-snapshot.yaml: key safe_area_usage
- this file
