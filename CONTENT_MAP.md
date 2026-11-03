# Content map

Generated from `src/data/curriculum.yaml` by `npm run content-map`. Do not edit by hand.

Lessons: 171 · done: 1 · planned: 170.
Only `done` lessons exist under `src/content/docs/{ar,en}/`. Level, time and prerequisites of planned lessons are a first pass (DECISIONS.md D-012).

## A. Fundamentals · الأساسيات المشتركة (`fundamentals/`, 1/21 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| A1 | `history-of-mobile-os` | A short history of mobile operating systems | قصة أنظمة تشغيل الموبايل باختصار | beginner | 25 | – | planned |
| A2 | `how-a-phone-runs-your-app` | How a phone runs your app: kernel, runtime, sandbox | كيف يشغّل الهاتف تطبيقك: النواة والـ runtime والـ sandbox | beginner | 30 | `fundamentals/history-of-mobile-os` | planned |
| A3 | `processes-and-threads` | Processes, threads and the main thread | العمليات والخيوط والـ main thread | beginner | 30 | `fundamentals/how-a-phone-runs-your-app` | planned |
| A4 | `anr-and-watchdog` | Why apps freeze: ANR and the watchdog | لماذا يتجمّد التطبيق: ANR والـ watchdog | beginner | 30 | `fundamentals/processes-and-threads` | planned |
| A5 | `app-startup-first-frame` | How Android, iOS and Flutter apps start and show the first screen | كيف تبدأ تطبيقات Android وiOS وFlutter وتعرض أول شاشة | beginner | 30 | – | done |
| A6 | `app-lifecycle-process-death` | App lifecycle and process death | دورة حياة التطبيق وموت العملية | beginner | 30 | `fundamentals/app-startup-first-frame` | planned |
| A7 | `rendering-pipeline` | The rendering pipeline: vsync, measure/layout/draw, 60/120Hz | خط الرسم: vsync والقياس والتخطيط والرسم | beginner | 30 | `fundamentals/app-lifecycle-process-death` | planned |
| A8 | `flutter-engine-vs-native-ui` | Flutter's engine vs native UI toolkits | محرك Flutter مقابل أدوات الواجهة الأصلية | beginner | 30 | `fundamentals/rendering-pipeline` | planned |
| A9 | `memory-gc-vs-arc` | Memory: ART garbage collection vs Swift ARC | الذاكرة: جامع القمامة في ART مقابل ARC في Swift | beginner | 30 | `fundamentals/flutter-engine-vs-native-ui` | planned |
| A10 | `memory-leaks` | Memory leaks: how they happen and how to find them | تسريبات الذاكرة: كيف تحدث وكيف تكتشفها | beginner | 30 | `fundamentals/memory-gc-vs-arc` | planned |
| A11 | `concurrency-models` | Concurrency models: threads, event loops, coroutines, actors, isolates | نماذج التزامن | beginner | 30 | `fundamentals/memory-leaks` | planned |
| A12 | `networking-http-json` | Networking from zero: HTTP, TLS, JSON | الشبكات من الصفر | beginner | 30 | `fundamentals/concurrency-models` | planned |
| A13 | `persistence-kinds` | Kinds of persistence: key-value, files, SQL, object stores | أنواع التخزين المحلي | beginner | 30 | `fundamentals/networking-http-json` | planned |
| A14 | `permissions-privacy` | Permissions and privacy | الأذونات والخصوصية | beginner | 30 | `fundamentals/persistence-kinds` | planned |
| A15 | `security-basics` | Security basics: secrets, secure storage, transport | أساسيات الأمان | beginner | 30 | `fundamentals/permissions-privacy` | planned |
| A16 | `packaging-signing-distribution` | Packaging, signing and distribution | التغليف والتوقيع والتوزيع | beginner | 30 | `fundamentals/security-basics` | planned |
| A17 | `accessibility-fundamentals` | Accessibility fundamentals | أساسيات إمكانية الوصول | beginner | 30 | `fundamentals/packaging-signing-distribution` | planned |
| A18 | `localization-and-rtl` | Localization and RTL | التعريب والاتجاه من اليمين لليسار | beginner | 30 | `fundamentals/accessibility-fundamentals` | planned |
| A19 | `testing-pyramid` | The testing pyramid on mobile | هرم الاختبارات في الموبايل | beginner | 30 | `fundamentals/localization-and-rtl` | planned |
| A20 | `ci-basics` | CI basics for mobile | أساسيات CI للموبايل | beginner | 30 | `fundamentals/testing-pyramid` | planned |
| A21 | `git-for-native-projects` | Git for native projects | Git في المشاريع الأصلية | beginner | 30 | `fundamentals/ci-basics` | planned |

## B. Languages · اللغات من الصفر (`languages/`, 0/23 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| B1 | `history-kotlin-and-swift` | Why Kotlin and Swift were born | لماذا وُلدت Kotlin وSwift | beginner | 25 | – | planned |
| B2 | `kotlin-first-steps` | Kotlin first steps (vs Dart) | الخطوات الأولى في Kotlin | beginner | 30 | `languages/history-kotlin-and-swift` | planned |
| B3 | `kotlin-null-safety` | Kotlin null safety | الأمان من null في Kotlin | beginner | 30 | `languages/kotlin-first-steps` | planned |
| B4 | `kotlin-classes-data-objects` | Classes, data classes, objects | الأصناف وdata classes والـ objects | beginner | 30 | `languages/kotlin-null-safety` | planned |
| B5 | `kotlin-enums-sealed` | Enums and sealed types | الـ enums والأنواع المختومة | beginner | 30 | `languages/kotlin-classes-data-objects` | planned |
| B6 | `kotlin-generics-interfaces` | Generics and interfaces | الـ generics والواجهات | beginner | 30 | `languages/kotlin-enums-sealed` | planned |
| B7 | `kotlin-extensions-lambdas` | Extensions, lambdas, scope functions | الامتدادات والـ lambdas ودوال النطاق | beginner | 30 | `languages/kotlin-generics-interfaces` | planned |
| B8 | `kotlin-collections` | Collections and sequences | المجموعات والـ sequences | beginner | 30 | `languages/kotlin-extensions-lambdas` | planned |
| B9 | `kotlin-errors` | Error handling: exceptions, Result, sealed results | معالجة الأخطاء في Kotlin | beginner | 30 | `languages/kotlin-collections` | planned |
| B10 | `kotlin-coroutines-basics` | Coroutines from zero | الـ coroutines من الصفر | beginner | 30 | `languages/kotlin-errors` | planned |
| B11 | `kotlin-flow-basics` | Flow and StateFlow (vs Stream) | Flow وStateFlow | beginner | 30 | `languages/kotlin-coroutines-basics` | planned |
| B12 | `swift-first-steps` | Swift first steps (vs Dart and Kotlin) | الخطوات الأولى في Swift | beginner | 30 | `languages/kotlin-flow-basics` | planned |
| B13 | `swift-optionals` | Optionals | الـ optionals في Swift | beginner | 30 | `languages/swift-first-steps` | planned |
| B14 | `swift-value-vs-reference` | Value vs reference types: struct vs class | أنواع القيمة مقابل المرجع | beginner | 30 | `languages/swift-optionals` | planned |
| B15 | `swift-enums-associated-values` | Enums with associated values | الـ enums بقيم مرفقة | beginner | 30 | `languages/swift-value-vs-reference` | planned |
| B16 | `swift-protocols-generics` | Protocols and generics | البروتوكولات والـ generics | beginner | 30 | `languages/swift-enums-associated-values` | planned |
| B17 | `swift-extensions-closures` | Extensions and closures | الامتدادات والـ closures | beginner | 30 | `languages/swift-protocols-generics` | planned |
| B18 | `swift-collections` | Collections | المجموعات في Swift | beginner | 30 | `languages/swift-extensions-closures` | planned |
| B19 | `swift-error-handling` | Error handling: throws, Result, typed throws | معالجة الأخطاء في Swift | beginner | 30 | `languages/swift-collections` | planned |
| B20 | `swift-async-await-basics` | async/await from zero | async/await من الصفر | beginner | 30 | `languages/swift-error-handling` | planned |
| B21 | `swift-property-wrappers-macros` | Property wrappers and macros | الـ property wrappers والـ macros | beginner | 30 | `languages/swift-async-await-basics` | planned |
| B22 | `reading-java` | Just enough Java to read legacy Android | ما يكفي من Java لقراءة الكود القديم | beginner | 30 | `languages/swift-property-wrappers-macros` | planned |
| B23 | `reading-objective-c` | Just enough Objective-C to read legacy iOS | ما يكفي من Objective-C لقراءة الكود القديم | beginner | 30 | `languages/reading-java` | planned |

## C. Android native · Android الأصلي (`android/`, 0/39 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| C1 | `history-of-android` | A history of Android development | تاريخ تطوير Android | beginner | 25 | – | planned |
| C2 | `studio-sdk-emulator` | Android Studio, SDK, emulator | Android Studio والـ SDK والمحاكي | intermediate | 30 | `android/history-of-android` | planned |
| C3 | `gradle-kotlin-dsl` | Gradle with the Kotlin DSL | Gradle بلغة Kotlin DSL | intermediate | 30 | `android/studio-sdk-emulator` | planned |
| C4 | `version-catalogs` | Dependencies and version catalogs | الاعتماديات وكتالوج الإصدارات | intermediate | 30 | `android/gradle-kotlin-dsl` | planned |
| C5 | `project-anatomy` | Anatomy of an Android project | تشريح مشروع Android | intermediate | 30 | `android/version-catalogs` | planned |
| C6 | `manifest` | The Manifest | ملف الـ Manifest | intermediate | 30 | `android/project-anatomy` | planned |
| C7 | `app-components-intents` | Components and intents | المكوّنات والـ Intents | intermediate | 30 | `android/manifest` | planned |
| C8 | `activity-lifecycle` | Activity lifecycle and configuration changes | دورة حياة الـ Activity وتغيّر الإعدادات | intermediate | 30 | `android/app-components-intents` | planned |
| C9 | `compose-mental-model` | Compose mental model (vs widgets) | طريقة تفكير Compose | intermediate | 30 | `android/activity-lifecycle` | planned |
| C10 | `compose-state-recomposition` | State and recomposition | الحالة وإعادة التركيب | intermediate | 30 | `android/compose-mental-model` | planned |
| C11 | `compose-modifiers-layouts` | Modifiers and layouts | الـ Modifiers والتخطيط | intermediate | 30 | `android/compose-state-recomposition` | planned |
| C12 | `compose-lists-pagers` | Lazy lists and pagers | القوائم الكسولة والـ Pagers | intermediate | 30 | `android/compose-modifiers-layouts` | planned |
| C13 | `compose-side-effects` | Side effects | التأثيرات الجانبية | intermediate | 30 | `android/compose-lists-pagers` | planned |
| C14 | `compose-material3-theming` | Material 3 theming | تخصيص المظهر بـ Material 3 | intermediate | 30 | `android/compose-side-effects` | planned |
| C15 | `compose-animation` | Animation | الحركة في Compose | intermediate | 30 | `android/compose-material3-theming` | planned |
| C16 | `resources-locales-rtl` | Resources, locales, RTL, fonts, dark mode | الموارد واللغات والـ RTL والخطوط والوضع الداكن | intermediate | 30 | `android/compose-animation` | planned |
| C17 | `viewmodel-stateflow` | ViewModel + StateFlow (vs Cubit) | ViewModel مع StateFlow | intermediate | 30 | `android/resources-locales-rtl` | planned |
| C18 | `coroutines-on-android` | Coroutines and Flow on Android | الـ coroutines وFlow في Android | intermediate | 30 | `android/viewmodel-stateflow` | planned |
| C19 | `navigation-compose` | Navigation in Compose | التنقل في Compose | intermediate | 30 | `android/coroutines-on-android` | planned |
| C20 | `dependency-injection` | DI: manual, Hilt, Koin | حقن الاعتماديات | intermediate | 30 | `android/navigation-compose` | planned |
| C21 | `networking-retrofit-okhttp` | Retrofit + OkHttp | الشبكات مع Retrofit وOkHttp | intermediate | 30 | `android/dependency-injection` | planned |
| C22 | `networking-ktor-serialization` | Ktor client + kotlinx.serialization | Ktor وkotlinx.serialization | intermediate | 30 | `android/networking-retrofit-okhttp` | planned |
| C23 | `room` | Room database | قاعدة بيانات Room | intermediate | 30 | `android/networking-ktor-serialization` | planned |
| C24 | `datastore-and-files` | DataStore and files | DataStore والملفات | intermediate | 30 | `android/room` | planned |
| C25 | `workmanager` | WorkManager | WorkManager | intermediate | 30 | `android/datastore-and-files` | planned |
| C26 | `notifications` | Notifications and channels | الإشعارات والقنوات | intermediate | 30 | `android/workmanager` | planned |
| C27 | `exact-alarms` | Exact alarms | المنبهات الدقيقة | intermediate | 30 | `android/notifications` | planned |
| C28 | `foreground-services` | Foreground services | خدمات الواجهة | intermediate | 30 | `android/exact-alarms` | planned |
| C29 | `media3-playback` | Media3 + MediaSession audio playback | تشغيل الصوت بـ Media3 | intermediate | 30 | `android/foreground-services` | planned |
| C30 | `sensors-location` | Sensors and location | الحساسات والموقع | intermediate | 30 | `android/media3-playback` | planned |
| C31 | `glance-widgets` | Home-screen widgets with Glance | ودجات الشاشة الرئيسية بـ Glance | intermediate | 30 | `android/sensors-location` | planned |
| C32 | `deep-links` | Deep links and App Links | الروابط العميقة | intermediate | 30 | `android/glance-widgets` | planned |
| C33 | `testing` | Testing on Android | الاختبارات في Android | intermediate | 30 | `android/deep-links` | planned |
| C34 | `profiling` | Profiling and performance | قياس الأداء | intermediate | 30 | `android/testing` | planned |
| C35 | `r8-and-play-release` | R8, signing and Play Console release | R8 والتوقيع والنشر على Play | intermediate | 30 | `android/profiling` | planned |
| C36 | `legacy-xml-views` | Legacy: XML Views | القديم: واجهات XML | intermediate | 30 | `android/r8-and-play-release` | planned |
| C37 | `legacy-fragments` | Legacy: Fragments | القديم: الـ Fragments | intermediate | 30 | `android/legacy-xml-views` | planned |
| C38 | `legacy-recyclerview` | Legacy: RecyclerView | القديم: RecyclerView | intermediate | 30 | `android/legacy-fragments` | planned |
| C39 | `legacy-asynctask-livedata` | Legacy: AsyncTask and LiveData | القديم: AsyncTask وLiveData | intermediate | 30 | `android/legacy-recyclerview` | planned |

## D. iOS native · iOS الأصلي (`ios/`, 0/37 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| D1 | `history-of-ios` | A history of iOS development | تاريخ تطوير iOS | beginner | 25 | – | planned |
| D2 | `xcode-simulators` | Xcode and simulators | Xcode والمحاكيات | intermediate | 30 | `ios/history-of-ios` | planned |
| D3 | `signing-provisioning` | Apple Developer Program, signing, provisioning | برنامج المطورين والتوقيع والـ provisioning | intermediate | 30 | `ios/xcode-simulators` | planned |
| D4 | `project-anatomy` | Targets, schemes, project anatomy | تشريح مشروع iOS | intermediate | 30 | `ios/signing-provisioning` | planned |
| D5 | `info-plist-entitlements` | Info.plist, entitlements, capabilities | Info.plist والصلاحيات والقدرات | intermediate | 30 | `ios/project-anatomy` | planned |
| D6 | `app-lifecycle` | AppDelegate, scenes, SwiftUI App | دورة حياة التطبيق في iOS | intermediate | 30 | `ios/info-plist-entitlements` | planned |
| D7 | `swiftui-mental-model` | SwiftUI mental model (vs widgets) | طريقة تفكير SwiftUI | intermediate | 30 | `ios/app-lifecycle` | planned |
| D8 | `swiftui-modifiers` | Modifiers | الـ modifiers في SwiftUI | intermediate | 30 | `ios/swiftui-mental-model` | planned |
| D9 | `swiftui-state` | @State, @Binding and friends | @State و@Binding وأخواتهما | intermediate | 30 | `ios/swiftui-modifiers` | planned |
| D10 | `swiftui-observation` | Observation and @Observable | Observation و@Observable | intermediate | 30 | `ios/swiftui-state` | planned |
| D11 | `swiftui-layout` | Layout: stacks, frames, the proposal system | التخطيط في SwiftUI | intermediate | 30 | `ios/swiftui-observation` | planned |
| D12 | `swiftui-lists` | Lists and lazy stacks | القوائم والـ lazy stacks | intermediate | 30 | `ios/swiftui-layout` | planned |
| D13 | `swiftui-navigation` | NavigationStack and navigation | التنقل في SwiftUI | intermediate | 30 | `ios/swiftui-lists` | planned |
| D14 | `swiftui-animation` | Animation | الحركة في SwiftUI | intermediate | 30 | `ios/swiftui-navigation` | planned |
| D15 | `swiftui-environment-theming` | Environment, theming, asset catalogs | الـ Environment والمظهر | intermediate | 30 | `ios/swiftui-animation` | planned |
| D16 | `uikit-essentials` | UIKit essentials | أساسيات UIKit | intermediate | 30 | `ios/swiftui-environment-theming` | planned |
| D17 | `uikit-swiftui-interop` | UIKit ↔ SwiftUI interop | التكامل بين UIKit وSwiftUI | intermediate | 30 | `ios/uikit-essentials` | planned |
| D18 | `concurrency-in-apps` | async/await, Task, MainActor in apps | التزامن داخل التطبيقات | intermediate | 30 | `ios/uikit-swiftui-interop` | planned |
| D19 | `swift6-strict-concurrency` | Swift 6 strict concurrency | التزامن الصارم في Swift 6 | intermediate | 30 | `ios/concurrency-in-apps` | planned |
| D20 | `urlsession-codable` | URLSession + Codable | URLSession وCodable | intermediate | 30 | `ios/swift6-strict-concurrency` | planned |
| D21 | `userdefaults-keychain-files` | UserDefaults, Keychain, files | UserDefaults وKeychain والملفات | intermediate | 30 | `ios/urlsession-codable` | planned |
| D22 | `swiftdata` | SwiftData | SwiftData | intermediate | 30 | `ios/userdefaults-keychain-files` | planned |
| D23 | `core-data-basics` | Core Data basics | أساسيات Core Data | intermediate | 30 | `ios/swiftdata` | planned |
| D24 | `string-catalogs-rtl` | String Catalogs and RTL | String Catalogs والـ RTL | intermediate | 30 | `ios/core-data-basics` | planned |
| D25 | `user-notifications` | Local notifications | الإشعارات المحلية | intermediate | 30 | `ios/string-catalogs-rtl` | planned |
| D26 | `background-execution` | Background execution | التنفيذ في الخلفية | intermediate | 30 | `ios/user-notifications` | planned |
| D27 | `avfoundation-now-playing` | AVFoundation, Now Playing, remote commands | تشغيل الصوت وNow Playing | intermediate | 30 | `ios/background-execution` | planned |
| D28 | `corelocation-coremotion` | CoreLocation and CoreMotion | CoreLocation وCoreMotion | intermediate | 30 | `ios/avfoundation-now-playing` | planned |
| D29 | `widgetkit` | WidgetKit | WidgetKit | intermediate | 30 | `ios/corelocation-coremotion` | planned |
| D30 | `app-intents` | App Intents | App Intents | intermediate | 30 | `ios/widgetkit` | planned |
| D31 | `swift-package-manager` | Swift Package Manager | Swift Package Manager | intermediate | 30 | `ios/app-intents` | planned |
| D32 | `testing` | Testing on iOS | الاختبارات في iOS | intermediate | 30 | `ios/swift-package-manager` | planned |
| D33 | `instruments` | Instruments and profiling | Instruments وقياس الأداء | intermediate | 30 | `ios/testing` | planned |
| D34 | `testflight-app-store` | TestFlight, App Store Connect, review | TestFlight والنشر والمراجعة | intermediate | 30 | `ios/instruments` | planned |
| D35 | `legacy-storyboards` | Legacy: storyboards | القديم: الـ Storyboards | intermediate | 30 | `ios/testflight-app-store` | planned |
| D36 | `legacy-combine-observableobject` | Legacy: Combine and ObservableObject | القديم: Combine وObservableObject | intermediate | 30 | `ios/legacy-storyboards` | planned |
| D37 | `legacy-cocoapods` | Legacy: CocoaPods | القديم: CocoaPods | intermediate | 30 | `ios/legacy-combine-observableobject` | planned |

## E. Flutter ↔ Native bridge · الجسر بين Flutter والأصلي (`bridge/`, 0/10 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| E1 | `history-of-flutter-embedding` | How Flutter embeds into Android and iOS | كيف يندمج Flutter داخل Android وiOS | beginner | 25 | – | planned |
| E2 | `platform-channels` | Platform channels, using lnastaqim's real channels | قنوات المنصة | intermediate | 30 | `bridge/history-of-flutter-embedding` | planned |
| E3 | `pigeon` | Type-safe channels with Pigeon | قنوات آمنة الأنواع بـ Pigeon | intermediate | 30 | `bridge/platform-channels` | planned |
| E4 | `ffi` | dart:ffi and native interop | dart:ffi والتكامل الأصلي | intermediate | 30 | `bridge/pigeon` | planned |
| E5 | `platform-views` | Platform views | الـ Platform Views | intermediate | 30 | `bridge/ffi` | planned |
| E6 | `add-to-app` | Add-to-app | إضافة Flutter لتطبيق أصلي | intermediate | 30 | `bridge/platform-views` | planned |
| E7 | `reading-adhan-engine` | Reading a real plugin: your adhan_engine | قراءة plugin حقيقي: adhan_engine | intermediate | 30 | `bridge/add-to-app` | planned |
| E8 | `engine-embedding-internals` | FlutterActivity, FlutterViewController, plugin registration | ما تحت الغطاء | intermediate | 30 | `bridge/reading-adhan-engine` | planned |
| E9 | `flutter-or-native` | When Flutter, when native | متى Flutter ومتى native | intermediate | 30 | `bridge/engine-embedding-internals` | planned |
| E10 | `migration-strategies` | Rewrite vs incremental vs shared logic | استراتيجيات الانتقال | intermediate | 30 | `bridge/flutter-or-native` | planned |

## F. Trends and new technologies · الاتجاهات والتقنيات الجديدة (`trends/`, 0/14 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| F1 | `how-platforms-evolve` | How the platforms evolve: the yearly cycle (history) | كيف تتطور المنصات سنويًا | beginner | 25 | – | planned |
| F2 | `kotlin-multiplatform` | Kotlin Multiplatform | Kotlin Multiplatform | intermediate | 30 | `trends/how-platforms-evolve` | planned |
| F3 | `compose-multiplatform` | Compose Multiplatform | Compose Multiplatform | intermediate | 30 | `trends/kotlin-multiplatform` | planned |
| F4 | `swift-concurrency-evolution` | Swift 6.x and approachable concurrency | تطور التزامن في Swift | intermediate | 30 | `trends/compose-multiplatform` | planned |
| F5 | `design-languages` | The newest design languages (Material 3 Expressive, Liquid Glass, and later) | لغات التصميم الأحدث | intermediate | 30 | `trends/swift-concurrency-evolution` | planned |
| F6 | `ui-framework-updates` | This year's SwiftUI and Compose updates | تحديثات SwiftUI وCompose | intermediate | 30 | `trends/design-languages` | planned |
| F7 | `adaptive-ui` | Adaptive UI, foldables, large screens | الواجهات المتكيّفة | intermediate | 30 | `trends/ui-framework-updates` | planned |
| F8 | `predictive-back-edge-to-edge` | Predictive back and edge-to-edge | الرجوع التنبّئي والشاشة الكاملة | intermediate | 30 | `trends/adaptive-ui` | planned |
| F9 | `on-device-ai` | On-device AI on Android and iOS | الذكاء الاصطناعي على الجهاز | intermediate | 30 | `trends/predictive-back-edge-to-edge` | planned |
| F10 | `ai-assisted-development` | AI-assisted development | التطوير بمساعدة الذكاء الاصطناعي | intermediate | 30 | `trends/on-device-ai` | planned |
| F11 | `live-activities-live-updates` | Live Activities and Live Updates | الأنشطة والتحديثات الحية | intermediate | 30 | `trends/ai-assisted-development` | planned |
| F12 | `wearables` | Wear OS and watchOS | Wear OS وwatchOS | intermediate | 30 | `trends/live-activities-live-updates` | planned |
| F13 | `privacy-requirements` | New privacy and security requirements | متطلبات الخصوصية الجديدة | intermediate | 30 | `trends/wearables` | planned |
| F14 | `cross-platform-landscape` | Flutter, React Native, KMP, MAUI, Capacitor | خريطة الحلول متعددة المنصات | intermediate | 30 | `trends/privacy-requirements` | planned |

## G. Many ways to build one app · طرق كثيرة لبناء تطبيق واحد (`architectures/`, 0/12 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| G1 | `history-of-app-architecture` | MVC → MVP → MVVM → MVI → UDF (history) | تاريخ معماريات التطبيقات | beginner | 25 | – | planned |
| G2 | `vocabulary-and-lnastaqim` | Layers, UDF, SSOT, mapped onto lnastaqim's Cubit+repo+ports | المفردات المعمارية على مشروعك | advanced | 30 | `architectures/history-of-app-architecture` | planned |
| G3 | `android-single-module-mvvm` | Android: single-module Compose MVVM | MVVM في وحدة واحدة | advanced | 30 | `architectures/vocabulary-and-lnastaqim` | planned |
| G4 | `android-multi-module-clean` | Android: multi-module + clean architecture | متعدد الوحدات ومعمارية نظيفة | advanced | 30 | `architectures/android-single-module-mvvm` | planned |
| G5 | `android-mvi` | Android: MVI | MVI في Android | advanced | 30 | `architectures/android-multi-module-clean` | planned |
| G6 | `android-legacy-xml` | Android: legacy XML + Fragments | Android القديم بـ XML | advanced | 30 | `architectures/android-mvi` | planned |
| G7 | `ios-swiftui-mvvm-vs-mv` | iOS: SwiftUI MVVM vs MV | MVVM مقابل MV في SwiftUI | advanced | 30 | `architectures/android-legacy-xml` | planned |
| G8 | `ios-tca` | iOS: The Composable Architecture | TCA في iOS | advanced | 30 | `architectures/ios-swiftui-mvvm-vs-mv` | planned |
| G9 | `ios-uikit-mvvm-coordinator` | iOS: UIKit + MVVM + coordinators | UIKit مع المنسّقين | advanced | 30 | `architectures/ios-tca` | planned |
| G10 | `ios-hybrid` | iOS: hybrid SwiftUI/UIKit | iOS الهجين | advanced | 30 | `architectures/ios-uikit-mvvm-coordinator` | planned |
| G11 | `kmp-shared-architecture` | Shared logic with KMP | منطق مشترك بـ KMP | advanced | 30 | `architectures/ios-hybrid` | planned |
| G12 | `choosing-matrix` | The "when to choose it" matrix | مصفوفة الاختيار | advanced | 30 | `architectures/kmp-shared-architecture` | planned |

## H. Capstone: lnastaqim native · المشروع الختامي: lnastaqim الأصلي (`capstone/`, 0/15 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| H1 | `overview-and-history` | lnastaqim: feature map and the codebase's own history (from git log, since 2024-02-15) | الخريطة والتاريخ | intermediate | 25 | – | planned |
| H2 | `m1-skeleton` | M1 Skeleton | الهيكل | advanced | 40 | `capstone/overview-and-history` | planned |
| H3 | `m2-settings-storage-theme` | M2 Settings, storage, theme | الإعدادات والتخزين والمظهر | advanced | 40 | `capstone/m1-skeleton` | planned |
| H4 | `m3-azkar-sibha` | M3 Azkar and sibha | الأذكار والسبحة | advanced | 40 | `capstone/m2-settings-storage-theme` | planned |
| H5 | `m4-prayer-times-qibla` | M4 Prayer times, calendar, qibla | مواقيت الصلاة والقبلة | advanced | 40 | `capstone/m3-azkar-sibha` | planned |
| H6 | `m5-bookmarks-notes-favourites` | M5 Bookmarks, notes, favourites | العلامات والملاحظات والمفضلة | advanced | 40 | `capstone/m4-prayer-times-qibla` | planned |
| H7 | `m6-networking-content` | M6 Networking, caching, error states | الشبكات والتخزين المؤقت | advanced | 40 | `capstone/m5-bookmarks-notes-favourites` | planned |
| H8 | `m7a-mushaf-paging` | M7a Mushaf: paged RTL reader | قارئ المصحف | advanced | 40 | `capstone/m6-networking-content` | planned |
| H9 | `m7b-mushaf-fonts` | M7b Mushaf: per-page fonts on demand | خطوط الصفحات عند الطلب | advanced | 40 | `capstone/m7a-mushaf-paging` | planned |
| H10 | `m7c-mushaf-search-tafseer` | M7c Mushaf: search and tafseer | البحث والتفسير | advanced | 40 | `capstone/m7b-mushaf-fonts` | planned |
| H11 | `m8a-audio-playback` | M8a Recitation playback | تشغيل التلاوة | advanced | 40 | `capstone/m7c-mushaf-search-tafseer` | planned |
| H12 | `m8b-background-controls` | M8b Background playback and controls | التشغيل في الخلفية | advanced | 40 | `capstone/m8a-audio-playback` | planned |
| H13 | `m9-adhan-reminders` | M9 Adhan and scheduled reminders | الأذان والتذكيرات | advanced | 40 | `capstone/m8b-background-controls` | planned |
| H14 | `m10-widgets-deep-links` | M10 Widgets and deep links | الودجات والروابط | advanced | 40 | `capstone/m9-adhan-reminders` | planned |
| H15 | `m11-quality-release` | M11 Accessibility, profiling, tests, release | الجودة والنشر | advanced | 40 | `capstone/m10-widgets-deep-links` | planned |
