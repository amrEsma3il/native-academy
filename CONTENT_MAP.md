# Content map

Generated from `src/data/curriculum.yaml` by `npm run content-map`. Do not edit by hand.

Lessons: 208 · done: 51 · planned: 157.
Only `done` lessons exist under `src/content/docs/{ar,en}/`. Level, time and prerequisites of planned lessons are a first pass (DECISIONS.md D-012).

## A. Fundamentals · الأساسيات المشتركة (`fundamentals/`, 26/26 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| A1 | `history-of-mobile-os` | A short history of mobile operating systems | قصة أنظمة تشغيل الموبايل باختصار | beginner | 25 | – | done |
| A2 | `how-a-phone-runs-your-app` | How a phone runs your app: kernel, runtime, sandbox | كيف يشغّل الهاتف تطبيقك: النواة والـ runtime والـ sandbox | beginner | 30 | `fundamentals/history-of-mobile-os` | done |
| A3 | `processes-and-threads` | Processes, threads and the main thread | العمليات والخيوط والـ main thread | beginner | 30 | `fundamentals/how-a-phone-runs-your-app` | done |
| A4 | `anr-and-watchdog` | Why apps freeze: ANR and the watchdog | لماذا يتجمّد التطبيق: ANR والـ watchdog | beginner | 30 | `fundamentals/processes-and-threads` | done |
| A5 | `app-startup-first-frame` | How Android, iOS and Flutter apps start and show the first screen | كيف تبدأ تطبيقات Android وiOS وFlutter وتعرض أول شاشة | beginner | 30 | – | done |
| A6 | `app-lifecycle-process-death` | App lifecycle and process death | دورة حياة التطبيق وموت العملية | beginner | 30 | `fundamentals/app-startup-first-frame` | done |
| A7 | `rendering-pipeline` | The rendering pipeline: vsync, measure/layout/draw, 60/120Hz | خط الرسم: vsync والقياس والتخطيط والرسم | beginner | 30 | `fundamentals/app-lifecycle-process-death` | done |
| A8 | `flutter-engine-vs-native-ui` | Flutter's engine vs native UI toolkits | محرك Flutter مقابل أدوات الواجهة الأصلية | beginner | 30 | `fundamentals/rendering-pipeline` | done |
| A9 | `memory-gc-vs-arc` | Memory: ART garbage collection vs Swift ARC | الذاكرة: جامع القمامة في ART مقابل ARC في Swift | beginner | 30 | `fundamentals/flutter-engine-vs-native-ui` | done |
| A10 | `memory-leaks` | Memory leaks: how they happen and how to find them | تسريبات الذاكرة: كيف تحدث وكيف تكتشفها | beginner | 30 | `fundamentals/memory-gc-vs-arc` | done |
| A11 | `concurrency-models` | Concurrency models: threads, event loops, coroutines, actors, isolates | نماذج التزامن | beginner | 30 | `fundamentals/memory-leaks` | done |
| A12 | `networking-http-json` | Networking from zero: HTTP, TLS, JSON | الشبكات من الصفر | beginner | 30 | `fundamentals/concurrency-models` | done |
| A13 | `persistence-kinds` | Kinds of persistence: key-value, files, SQL, object stores | أنواع التخزين المحلي | beginner | 30 | `fundamentals/networking-http-json` | done |
| A14 | `permissions-privacy` | Permissions and privacy | الأذونات والخصوصية | beginner | 30 | `fundamentals/persistence-kinds` | done |
| A15 | `security-basics` | Security basics: secrets, secure storage, transport | أساسيات الأمان | beginner | 30 | `fundamentals/permissions-privacy` | done |
| A16 | `packaging-signing-distribution` | Packaging, signing and distribution | التغليف والتوقيع والتوزيع | beginner | 30 | `fundamentals/security-basics` | done |
| A17 | `accessibility-fundamentals` | Accessibility fundamentals | أساسيات إمكانية الوصول | beginner | 30 | `fundamentals/packaging-signing-distribution` | done |
| A18 | `localization-and-rtl` | Localization and RTL | التعريب والاتجاه من اليمين لليسار | beginner | 30 | `fundamentals/accessibility-fundamentals` | done |
| A19 | `testing-pyramid` | The testing pyramid on mobile | هرم الاختبارات في الموبايل | beginner | 30 | `fundamentals/localization-and-rtl` | done |
| A20 | `ci-basics` | CI basics for mobile | أساسيات CI للموبايل | beginner | 30 | `fundamentals/testing-pyramid` | done |
| A21 | `git-for-native-projects` | Git for native projects | Git في المشاريع الأصلية | beginner | 30 | `fundamentals/ci-basics` | done |
| A22 | `sql-fundamentals` | SQL fundamentals: SELECT, JOIN, indexes, transactions, migrations | أساسيات SQL: SELECT وJOIN والفهارس والمعاملات والترحيل | beginner | 40 | `fundamentals/persistence-kinds` | done |
| A23 | `caching-and-offline-first` | Caching and offline-first: HTTP cache, ETag, TTL, single source of truth | التخزين المؤقت والعمل دون اتصال: ذاكرة HTTP وETag وTTL ومصدر الحقيقة الواحد | intermediate | 40 | `fundamentals/networking-http-json`, `fundamentals/sql-fundamentals` | done |
| A24 | `api-design-auth-pagination` | API design for mobile: REST conventions, auth and token refresh, pagination, retry, errors | تصميم الـ API للموبايل: REST والمصادقة وتجديد الرمز والترقيم وإعادة المحاولة والأخطاء | intermediate | 40 | `fundamentals/networking-http-json`, `fundamentals/security-basics` | done |
| A25 | `crash-reporting-analytics` | Crash reporting and analytics (Crashlytics as the running example) | تقارير الأعطال والتحليلات (مع Crashlytics مثالًا) | beginner | 30 | `fundamentals/anr-and-watchdog`, `fundamentals/packaging-signing-distribution` | done |
| A26 | `screen-density-and-scaling` | Screen size, pixel density and scaling: dp, points, @2x/@3x and devicePixelRatio | حجم الشاشة وكثافة البكسلات والتحجيم: dp والنقاط وصور @2x/@3x وdevicePixelRatio | beginner | 40 | `fundamentals/rendering-pipeline` | done |

## B. Languages · اللغات من الصفر (`languages/`, 23/23 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| B1 | `history-kotlin-and-swift` | Why Kotlin and Swift were born | لماذا وُلدت Kotlin وSwift | beginner | 25 | – | done |
| B2 | `kotlin-first-steps` | Kotlin first steps (vs Dart) | الخطوات الأولى في Kotlin | beginner | 30 | `languages/history-kotlin-and-swift` | done |
| B3 | `kotlin-null-safety` | Kotlin null safety | الأمان من null في Kotlin | beginner | 30 | `languages/kotlin-first-steps` | done |
| B4 | `kotlin-classes-data-objects` | Classes, data classes, objects | الأصناف وdata classes والـ objects | beginner | 30 | `languages/kotlin-null-safety` | done |
| B5 | `kotlin-enums-sealed` | Enums and sealed types | الـ enums والأنواع المختومة | beginner | 30 | `languages/kotlin-classes-data-objects` | done |
| B6 | `kotlin-generics-interfaces` | Generics and interfaces | الـ generics والواجهات | beginner | 30 | `languages/kotlin-enums-sealed` | done |
| B7 | `kotlin-extensions-lambdas` | Extensions, lambdas, scope functions | الامتدادات والـ lambdas ودوال النطاق | beginner | 30 | `languages/kotlin-generics-interfaces` | done |
| B8 | `kotlin-collections` | Collections and sequences | المجموعات والـ sequences | beginner | 30 | `languages/kotlin-extensions-lambdas` | done |
| B9 | `kotlin-errors` | Error handling: exceptions, Result, sealed results | معالجة الأخطاء في Kotlin | beginner | 30 | `languages/kotlin-collections` | done |
| B10 | `kotlin-coroutines-basics` | Coroutines from zero | الـ coroutines من الصفر | beginner | 30 | `languages/kotlin-errors` | done |
| B11 | `kotlin-flow-basics` | Flow and StateFlow (vs Stream) | Flow وStateFlow | beginner | 30 | `languages/kotlin-coroutines-basics` | done |
| B12 | `swift-first-steps` | Swift first steps (vs Dart and Kotlin) | الخطوات الأولى في Swift | beginner | 30 | `languages/kotlin-flow-basics` | done |
| B13 | `swift-optionals` | Optionals | الـ optionals في Swift | beginner | 30 | `languages/swift-first-steps` | done |
| B14 | `swift-value-vs-reference` | Value vs reference types: struct vs class | أنواع القيمة مقابل المرجع | beginner | 30 | `languages/swift-optionals` | done |
| B15 | `swift-enums-associated-values` | Enums with associated values | الـ enums بقيم مرفقة | beginner | 30 | `languages/swift-value-vs-reference` | done |
| B16 | `swift-protocols-generics` | Protocols and generics | البروتوكولات والـ generics | beginner | 30 | `languages/swift-enums-associated-values` | done |
| B17 | `swift-extensions-closures` | Extensions and closures | الامتدادات والـ closures | beginner | 30 | `languages/swift-protocols-generics` | done |
| B18 | `swift-collections` | Collections | المجموعات في Swift | beginner | 30 | `languages/swift-extensions-closures` | done |
| B19 | `swift-error-handling` | Error handling: throws, Result, typed throws | معالجة الأخطاء في Swift | beginner | 30 | `languages/swift-collections` | done |
| B20 | `swift-async-await-basics` | async/await from zero | async/await من الصفر | beginner | 30 | `languages/swift-error-handling` | done |
| B21 | `swift-property-wrappers-macros` | Property wrappers and macros | الـ property wrappers والـ macros | beginner | 30 | `languages/swift-async-await-basics` | done |
| B22 | `reading-java` | Just enough Java to read legacy Android | ما يكفي من Java لقراءة الكود القديم | beginner | 30 | `languages/swift-property-wrappers-macros` | done |
| B23 | `reading-objective-c` | Just enough Objective-C to read legacy iOS | ما يكفي من Objective-C لقراءة الكود القديم | beginner | 30 | `languages/reading-java` | done |

## C. Android native · Android الأصلي (`android/`, 1/46 done)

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
| C12 | `responsive-adaptive-android` | Responsive and adaptive layouts on Android: window size classes, ConstraintLayout, qualifiers vs Compose | التخطيطات المتجاوبة والتكيفية في Android: أصناف حجم النافذة وConstraintLayout والمؤهِّلات مقابل Compose | intermediate | 50 | `android/compose-modifiers-layouts`, `fundamentals/screen-density-and-scaling` | done |
| C13 | `compose-lists-pagers` | Lazy lists and pagers | القوائم الكسولة والـ Pagers | intermediate | 30 | `android/compose-modifiers-layouts` | planned |
| C14 | `compose-side-effects` | Side effects | التأثيرات الجانبية | intermediate | 30 | `android/compose-lists-pagers` | planned |
| C15 | `compose-material3-theming` | Material 3 theming | تخصيص المظهر بـ Material 3 | intermediate | 30 | `android/compose-side-effects` | planned |
| C16 | `compose-animation` | Animation | الحركة في Compose | intermediate | 30 | `android/compose-material3-theming` | planned |
| C17 | `resources-locales-rtl` | Resources, locales, RTL, fonts, dark mode | الموارد واللغات والـ RTL والخطوط والوضع الداكن | intermediate | 30 | `android/compose-animation` | planned |
| C18 | `viewmodel-stateflow` | ViewModel + StateFlow (vs Cubit) | ViewModel مع StateFlow | intermediate | 30 | `android/resources-locales-rtl` | planned |
| C19 | `coroutines-on-android` | Coroutines and Flow on Android | الـ coroutines وFlow في Android | intermediate | 30 | `android/viewmodel-stateflow` | planned |
| C20 | `navigation-compose` | Navigation in Compose | التنقل في Compose | intermediate | 30 | `android/coroutines-on-android` | planned |
| C21 | `dependency-injection` | DI: manual, Hilt, Koin | حقن الاعتماديات | intermediate | 30 | `android/navigation-compose` | planned |
| C22 | `networking-retrofit-okhttp` | Retrofit + OkHttp | الشبكات مع Retrofit وOkHttp | intermediate | 30 | `android/dependency-injection` | planned |
| C23 | `networking-ktor-serialization` | Ktor client + kotlinx.serialization | Ktor وkotlinx.serialization | intermediate | 30 | `android/networking-retrofit-okhttp` | planned |
| C24 | `debugging-tools` | Debugging tools: Logcat, debugger, Layout Inspector, network inspector | أدوات التصحيح: Logcat والـ debugger وLayout Inspector ومفتش الشبكة | intermediate | 30 | `android/networking-ktor-serialization` | planned |
| C25 | `images-and-http-cache` | Images and the HTTP cache: Coil + OkHttp cache | الصور وذاكرة HTTP المؤقتة: Coil مع OkHttp | intermediate | 30 | `android/debugging-tools`, `fundamentals/caching-and-offline-first` | planned |
| C26 | `room` | Room database | قاعدة بيانات Room | intermediate | 30 | `android/images-and-http-cache` | planned |
| C27 | `datastore-and-files` | DataStore and files | DataStore والملفات | intermediate | 30 | `android/room` | planned |
| C28 | `workmanager` | WorkManager | WorkManager | intermediate | 30 | `android/datastore-and-files` | planned |
| C29 | `notifications` | Notifications and channels | الإشعارات والقنوات | intermediate | 30 | `android/workmanager` | planned |
| C30 | `push-notifications-fcm` | Push notifications with Firebase Cloud Messaging | الإشعارات البعيدة مع Firebase Cloud Messaging | intermediate | 30 | `android/notifications` | planned |
| C31 | `exact-alarms` | Exact alarms | المنبهات الدقيقة | intermediate | 30 | `android/push-notifications-fcm` | planned |
| C32 | `foreground-services` | Foreground services | خدمات الواجهة | intermediate | 30 | `android/exact-alarms` | planned |
| C33 | `media3-playback` | Media3 + MediaSession audio playback | تشغيل الصوت بـ Media3 | intermediate | 30 | `android/foreground-services` | planned |
| C34 | `sensors-location` | Sensors and location | الحساسات والموقع | intermediate | 30 | `android/media3-playback` | planned |
| C35 | `camerax` | CameraX: preview, capture, analysis | CameraX: المعاينة والالتقاط والتحليل | intermediate | 30 | `android/sensors-location`, `fundamentals/permissions-privacy` | planned |
| C36 | `biometric-prompt` | BiometricPrompt | BiometricPrompt | intermediate | 30 | `android/camerax`, `fundamentals/security-basics` | planned |
| C37 | `bluetooth-classic-and-ble` | Bluetooth Classic and BLE: discovery, pairing, GATT, permissions | البلوتوث الكلاسيكي وBLE: الاكتشاف والاقتران وGATT والأذونات | advanced | 40 | `android/biometric-prompt`, `fundamentals/permissions-privacy` | planned |
| C38 | `glance-widgets` | Home-screen widgets with Glance | ودجات الشاشة الرئيسية بـ Glance | intermediate | 30 | `android/bluetooth-classic-and-ble` | planned |
| C39 | `deep-links` | Deep links and App Links | الروابط العميقة | intermediate | 30 | `android/glance-widgets` | planned |
| C40 | `testing` | Testing on Android | الاختبارات في Android | intermediate | 30 | `android/deep-links` | planned |
| C41 | `profiling` | Profiling and performance | قياس الأداء | intermediate | 30 | `android/testing` | planned |
| C42 | `r8-and-play-release` | R8, signing and Play Console release | R8 والتوقيع والنشر على Play | intermediate | 30 | `android/profiling` | planned |
| C43 | `legacy-xml-views` | Legacy: XML Views | القديم: واجهات XML | intermediate | 30 | `android/r8-and-play-release` | planned |
| C44 | `legacy-fragments` | Legacy: Fragments | القديم: الـ Fragments | intermediate | 30 | `android/legacy-xml-views` | planned |
| C45 | `legacy-recyclerview` | Legacy: RecyclerView | القديم: RecyclerView | intermediate | 30 | `android/legacy-fragments` | planned |
| C46 | `legacy-asynctask-livedata` | Legacy: AsyncTask and LiveData | القديم: AsyncTask وLiveData | intermediate | 30 | `android/legacy-recyclerview` | planned |

## D. iOS native · iOS الأصلي (`ios/`, 1/44 done)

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
| D12 | `responsive-adaptive-ios` | Responsive and adaptive layouts on iOS: Auto Layout, size classes, ViewThatFits, NavigationSplitView | التخطيطات المتجاوبة والتكيفية في iOS: Auto Layout وأصناف الحجم وViewThatFits وNavigationSplitView | intermediate | 50 | `ios/swiftui-layout`, `fundamentals/screen-density-and-scaling` | done |
| D13 | `swiftui-lists` | Lists and lazy stacks | القوائم والـ lazy stacks | intermediate | 30 | `ios/swiftui-layout` | planned |
| D14 | `swiftui-navigation` | NavigationStack and navigation | التنقل في SwiftUI | intermediate | 30 | `ios/swiftui-lists` | planned |
| D15 | `swiftui-animation` | Animation | الحركة في SwiftUI | intermediate | 30 | `ios/swiftui-navigation` | planned |
| D16 | `swiftui-environment-theming` | Environment, theming, asset catalogs | الـ Environment والمظهر | intermediate | 30 | `ios/swiftui-animation` | planned |
| D17 | `uikit-essentials` | UIKit essentials | أساسيات UIKit | intermediate | 30 | `ios/swiftui-environment-theming` | planned |
| D18 | `uikit-swiftui-interop` | UIKit ↔ SwiftUI interop | التكامل بين UIKit وSwiftUI | intermediate | 30 | `ios/uikit-essentials` | planned |
| D19 | `concurrency-in-apps` | async/await, Task, MainActor in apps | التزامن داخل التطبيقات | intermediate | 30 | `ios/uikit-swiftui-interop` | planned |
| D20 | `swift6-strict-concurrency` | Swift 6 strict concurrency | التزامن الصارم في Swift 6 | intermediate | 30 | `ios/concurrency-in-apps` | planned |
| D21 | `urlsession-codable` | URLSession + Codable | URLSession وCodable | intermediate | 30 | `ios/swift6-strict-concurrency` | planned |
| D22 | `debugging-xcode-lldb` | Debugging in Xcode: breakpoints, LLDB, view debugger, memory graph | التصحيح في Xcode: نقاط التوقف وLLDB ومصحح الواجهة ورسم الذاكرة | intermediate | 30 | `ios/urlsession-codable` | planned |
| D23 | `images-and-urlcache` | Images and URLCache: AsyncImage and the URL cache | الصور وURLCache: AsyncImage وذاكرة الروابط | intermediate | 30 | `ios/debugging-xcode-lldb`, `fundamentals/caching-and-offline-first` | planned |
| D24 | `userdefaults-keychain-files` | UserDefaults, Keychain, files | UserDefaults وKeychain والملفات | intermediate | 30 | `ios/images-and-urlcache` | planned |
| D25 | `swiftdata` | SwiftData | SwiftData | intermediate | 30 | `ios/userdefaults-keychain-files` | planned |
| D26 | `core-data-basics` | Core Data basics | أساسيات Core Data | intermediate | 30 | `ios/swiftdata` | planned |
| D27 | `string-catalogs-rtl` | String Catalogs and RTL | String Catalogs والـ RTL | intermediate | 30 | `ios/core-data-basics` | planned |
| D28 | `user-notifications` | Local notifications | الإشعارات المحلية | intermediate | 30 | `ios/string-catalogs-rtl` | planned |
| D29 | `push-notifications-apns` | Push notifications with APNs | الإشعارات البعيدة مع APNs | intermediate | 30 | `ios/user-notifications` | planned |
| D30 | `background-execution` | Background execution | التنفيذ في الخلفية | intermediate | 30 | `ios/push-notifications-apns` | planned |
| D31 | `avfoundation-now-playing` | AVFoundation, Now Playing, remote commands | تشغيل الصوت وNow Playing | intermediate | 30 | `ios/background-execution` | planned |
| D32 | `corelocation-coremotion` | CoreLocation and CoreMotion | CoreLocation وCoreMotion | intermediate | 30 | `ios/avfoundation-now-playing` | planned |
| D33 | `camera-avfoundation` | Camera with AVFoundation | الكاميرا مع AVFoundation | intermediate | 30 | `ios/corelocation-coremotion`, `fundamentals/permissions-privacy` | planned |
| D34 | `local-authentication` | Local Authentication: Face ID and Touch ID | المصادقة المحلية: Face ID وTouch ID | intermediate | 30 | `ios/camera-avfoundation`, `fundamentals/security-basics` | planned |
| D35 | `corebluetooth` | CoreBluetooth: central and peripheral roles, scanning, characteristics | CoreBluetooth: دورا central وperipheral والمسح والخصائص | advanced | 40 | `ios/local-authentication`, `fundamentals/permissions-privacy` | planned |
| D36 | `widgetkit` | WidgetKit | WidgetKit | intermediate | 30 | `ios/corebluetooth` | planned |
| D37 | `app-intents` | App Intents | App Intents | intermediate | 30 | `ios/widgetkit` | planned |
| D38 | `swift-package-manager` | Swift Package Manager | Swift Package Manager | intermediate | 30 | `ios/app-intents` | planned |
| D39 | `testing` | Testing on iOS | الاختبارات في iOS | intermediate | 30 | `ios/swift-package-manager` | planned |
| D40 | `instruments` | Instruments and profiling | Instruments وقياس الأداء | intermediate | 30 | `ios/testing` | planned |
| D41 | `testflight-app-store` | TestFlight, App Store Connect, review | TestFlight والنشر والمراجعة | intermediate | 30 | `ios/instruments` | planned |
| D42 | `legacy-storyboards` | Legacy: storyboards | القديم: الـ Storyboards | intermediate | 30 | `ios/testflight-app-store` | planned |
| D43 | `legacy-combine-observableobject` | Legacy: Combine and ObservableObject | القديم: Combine وObservableObject | intermediate | 30 | `ios/legacy-storyboards` | planned |
| D44 | `legacy-cocoapods` | Legacy: CocoaPods | القديم: CocoaPods | intermediate | 30 | `ios/legacy-combine-observableobject` | planned |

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

## H. Mobile security: how your own apps can be inspected, so you can secure them · أمان التطبيقات: كيف يمكن فحص تطبيقاتك لتحصّنها (`mobile-security/`, 0/11 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| H1 | `history-of-mobile-reverse-engineering` | History of mobile app analysis and hardening | تاريخ تحليل تطبيقات الموبايل وتحصينها | beginner | 25 | `fundamentals/security-basics`, `fundamentals/packaging-signing-distribution` | planned |
| H2 | `android-app-anatomy-for-analysis` | Android app anatomy for analysis: APK, DEX, manifest, signing block | تشريح تطبيق Android للتحليل: APK وDEX والـ manifest وكتلة التوقيع | intermediate | 40 | `mobile-security/history-of-mobile-reverse-engineering`, `android/project-anatomy` | planned |
| H3 | `ios-app-anatomy-for-analysis` | iOS app anatomy for analysis: IPA, Mach-O, code signature, entitlements | تشريح تطبيق iOS للتحليل: IPA وMach-O وتوقيع الكود والـ entitlements | intermediate | 40 | `mobile-security/android-app-anatomy-for-analysis`, `ios/project-anatomy` | planned |
| H4 | `flutter-apps-under-analysis` | Flutter apps under analysis: what an AOT build exposes | تطبيقات Flutter تحت التحليل: ما يكشفه البناء المترجم | intermediate | 40 | `mobile-security/ios-app-anatomy-for-analysis`, `fundamentals/flutter-engine-vs-native-ui` | planned |
| H5 | `static-analysis-walkthrough` | Static analysis walkthrough on a real debug build | جولة في التحليل الساكن على بناء debug حقيقي | advanced | 40 | `mobile-security/flutter-apps-under-analysis` | planned |
| H6 | `dynamic-analysis-concepts` | Dynamic analysis concepts (docs-only): Frida, objection, MobSF and why they need special setups | مفاهيم التحليل الديناميكي (توثيقي فقط): Frida وobjection وMobSF ولماذا تحتاج إعدادًا خاصًا | advanced | 30 | `mobile-security/static-analysis-walkthrough` | planned |
| H7 | `network-traffic-inspection` | Network traffic inspection with an HTTPS proxy, on a test setup you control | فحص حركة الشبكة بوكيل HTTPS على بيئة اختبار تملكها | advanced | 40 | `mobile-security/dynamic-analysis-concepts`, `fundamentals/networking-http-json` | planned |
| H8 | `hardening-android` | Hardening Android: R8, secrets, exported components, root detection, Play Integrity | تحصين Android: R8 والأسرار والمكوّنات المكشوفة وكشف الروت وPlay Integrity | advanced | 40 | `mobile-security/static-analysis-walkthrough`, `android/r8-and-play-release` | planned |
| H9 | `hardening-ios` | Hardening iOS: obfuscation limits, jailbreak detection, App Attest, Keychain | تحصين iOS: حدود التعتيم وكشف الجيلبريك وApp Attest وKeychain | advanced | 40 | `mobile-security/hardening-android`, `ios/userdefaults-keychain-files` | planned |
| H10 | `certificate-pinning-both-platforms` | Certificate pinning on both platforms | تثبيت الشهادات على المنصتين | advanced | 40 | `mobile-security/network-traffic-inspection`, `mobile-security/hardening-ios` | planned |
| H11 | `applying-it-to-lnastaqim` | Applying it to lnastaqim: checklist, prioritized fixes, before and after | تطبيق ذلك على lnastaqim: قائمة فحص وإصلاحات مرتبة قبل وبعد | advanced | 40 | `mobile-security/certificate-pinning-both-platforms`, `fundamentals/security-basics` | planned |

## I. Capstone 0: a small native receipt-printer app · المشروع التدريبي 0: تطبيق أصلي صغير لطابعة الإيصالات (`capstone-0-printer/`, 0/7 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| I1 | `overview-and-scope` | Capstone 0 overview: scope, architecture, ESC/POS primer (no Flutter version exists) | نظرة عامة على المشروع 0: النطاق والعمارة ومدخل ESC/POS (لا توجد نسخة Flutter) | intermediate | 25 | `android/bluetooth-classic-and-ble`, `ios/corebluetooth`, `android/room`, `ios/swiftdata` | planned |
| I2 | `p1-skeleton-settings` | P1 Skeleton and settings screen | الهيكل وشاشة الإعدادات | advanced | 40 | `capstone-0-printer/overview-and-scope` | planned |
| I3 | `p2-saved-printers-history-storage` | P2 Saved printers and print history (Room / SwiftData) | الطابعات المحفوظة وسجل الطباعة (Room وSwiftData) | advanced | 40 | `capstone-0-printer/p1-skeleton-settings` | planned |
| I4 | `p3-wifi-raw-socket-escpos` | P3 Wi-Fi printing: raw socket and ESC/POS | الطباعة عبر Wi-Fi: socket خام وESC/POS | advanced | 40 | `capstone-0-printer/p2-saved-printers-history-storage` | planned |
| I5 | `p4-bluetooth-discover-connect` | P4 Bluetooth: discover, pair and connect (Classic and BLE) | البلوتوث: الاكتشاف والاقتران والاتصال (Classic وBLE) | advanced | 40 | `capstone-0-printer/p3-wifi-raw-socket-escpos` | planned |
| I6 | `p5-print-job-formatting` | P5 Print job formatting: text and QR code | تنسيق مهمة الطباعة: النص ورمز QR | advanced | 40 | `capstone-0-printer/p4-bluetooth-discover-connect` | planned |
| I7 | `p6-quality-acceptance` | P6 Errors, tests and acceptance checklist | الأخطاء والاختبارات وقائمة القبول | advanced | 40 | `capstone-0-printer/p5-print-job-formatting` | planned |

## J. Capstone: lnastaqim native · المشروع الختامي: lnastaqim الأصلي (`capstone/`, 0/15 done)

| # | slug | English | العربية | level | min | prerequisites | status |
|---|---|---|---|---|---|---|---|
| J1 | `overview-and-history` | lnastaqim: feature map and the codebase's own history (from git log, since 2024-02-15) | الخريطة والتاريخ | intermediate | 25 | `capstone-0-printer/p6-quality-acceptance` | planned |
| J2 | `m1-skeleton` | M1 Skeleton | الهيكل | advanced | 40 | `capstone/overview-and-history` | planned |
| J3 | `m2-settings-storage-theme` | M2 Settings, storage, theme | الإعدادات والتخزين والمظهر | advanced | 40 | `capstone/m1-skeleton` | planned |
| J4 | `m3-azkar-sibha` | M3 Azkar and sibha | الأذكار والسبحة | advanced | 40 | `capstone/m2-settings-storage-theme` | planned |
| J5 | `m4-prayer-times-qibla` | M4 Prayer times, calendar, qibla | مواقيت الصلاة والقبلة | advanced | 40 | `capstone/m3-azkar-sibha` | planned |
| J6 | `m5-bookmarks-notes-favourites` | M5 Bookmarks, notes, favourites | العلامات والملاحظات والمفضلة | advanced | 40 | `capstone/m4-prayer-times-qibla` | planned |
| J7 | `m6-networking-content` | M6 Networking, caching, error states | الشبكات والتخزين المؤقت | advanced | 40 | `capstone/m5-bookmarks-notes-favourites` | planned |
| J8 | `m7a-mushaf-paging` | M7a Mushaf: paged RTL reader | قارئ المصحف | advanced | 40 | `capstone/m6-networking-content` | planned |
| J9 | `m7b-mushaf-fonts` | M7b Mushaf: per-page fonts on demand | خطوط الصفحات عند الطلب | advanced | 40 | `capstone/m7a-mushaf-paging` | planned |
| J10 | `m7c-mushaf-search-tafseer` | M7c Mushaf: search and tafseer | البحث والتفسير | advanced | 40 | `capstone/m7b-mushaf-fonts` | planned |
| J11 | `m8a-audio-playback` | M8a Recitation playback | تشغيل التلاوة | advanced | 40 | `capstone/m7c-mushaf-search-tafseer` | planned |
| J12 | `m8b-background-controls` | M8b Background playback and controls | التشغيل في الخلفية | advanced | 40 | `capstone/m8a-audio-playback` | planned |
| J13 | `m9-adhan-reminders` | M9 Adhan and scheduled reminders | الأذان والتذكيرات | advanced | 40 | `capstone/m8b-background-controls` | planned |
| J14 | `m10-widgets-deep-links` | M10 Widgets and deep links | الودجات والروابط | advanced | 40 | `capstone/m9-adhan-reminders` | planned |
| J15 | `m11-quality-release` | M11 Accessibility, profiling, tests, release | الجودة والنشر | advanced | 40 | `capstone/m10-widgets-deep-links` | planned |
