---
verified_on: 2026-11-18
---

# Part C, C21 `android/dependency-injection` (2026-11-18)

Repo reads were read-only at HEAD `53fe292` on `v3`, through `git grep` and `git show 53fe292:<path>` (not the working tree, which had the owner's unrelated uncommitted edits during the session; none of them was read or relied on). Counts and commands are in the snapshot key `di_usage`. Nothing was written outside `_study/native-academy/` and the scratchpad; no Flutter or Gradle command ran in the repo (the Flutter twin ran in a scratch project, `flutter pub get` there only).

## Pages opened (cited only these, final URLs)

All opened on 2026-11-18 with `curl -L` (user agent set): HTTP 200, 0 redirects, so the cited URL is the final URL.

| URL | Facts used |
|---|---|
| developer.android.com/training/dependency-injection | DI is based on inversion of control; manual DI vs libraries (reflection-based at run time, static code generation at compile time); Dagger maintained by Google; service locator comparison (harder to test, dependencies hidden, scoping harder); Hilt is Jetpack's recommended DI library, built on Dagger; benefits (reuse, refactoring, testing) |
| .../dependency-injection/manual | container owned by the Application, ViewModel factory, `viewModelFactory`, consumed by `viewModel(factory=...)`; flow containers; boilerplate warnings |
| .../dependency-injection/hilt-android | `@HiltAndroidApp`, `@AndroidEntryPoint`, `@Inject`, modules, `@InstallIn`, `@Binds`, `@Provides`, component table and lifetimes, scopes (unscoped by default, scope must match the component), warning that scoped objects stay in memory, KSP setup with Hilt 2.57.1 and Java 17, Dagger validates graphs at build time |
| .../dependency-injection/hilt-jetpack | `@HiltViewModel`, `@ViewModelScoped` (one instance across everything injected into one ViewModel, different for other ViewModels; share with `@ActivityRetainedScoped` or `@Singleton`), `hiltViewModel()` with Navigation Compose, assisted injection (`@AssistedInject`, `@Assisted`, `@AssistedFactory`, `assistedFactory =`), the dependency `hilt-lifecycle-viewmodel-compose:1.3.0` |
| .../dependency-injection/hilt-testing | `@TestInstallIn(replaces=...)`, `@UninstallModules`; docs only |
| .../dependency-injection/dagger-android | title and role: using Dagger in Android apps; opened, used only to name the guide |
| .../topic/libraries/architecture/viewmodel/viewmodel-factories | `viewModelFactory { initializer { } }`, `CreationExtras`, `APPLICATION_KEY`, `createSavedStateHandle()` |
| .../build/migrate-to-ksp | kapt in maintenance mode; KSP up to 2x faster; kapt stubs stay while any kapt processor remains in the module |
| .../jetpack/androidx/releases/hilt | `androidx.hilt` 1.4.0 dated July 01, 2026; 1.4.0-beta01 raised Compose `compileSdk` to 37 (AGP 9.2.0 minimum with Compose); 1.3.0 (September 10, 2025) moved `hiltViewModel()` to `hilt-lifecycle-viewmodel-compose`, package `androidx.hilt.lifecycle.viewmodel.compose`; 1.4.0-alpha01 needs KGP 2.2.0 |
| dagger.dev/hilt/ | Hilt goals: simplify Dagger setup for Android, standard components and scopes, different bindings per build type |
| dagger.dev/hilt/components.html | component table, lifetimes and scope annotations, scoped vs unscoped bindings |
| github.com/InsertKoinIO/koin | README (raw): "pragmatic, lightweight dependency injection framework for Kotlin developers, developed by Kotzilla and open-source contributors"; compile-safe claim through the Koin Compiler Plugin |
| github.com/InsertKoinIO/koin-compiler-plugin | README (raw) and docs/COMPILE_TIME_SAFETY.md (raw): usage, compatibility (Koin 4.2.0+, K2, Kotlin 2.3.20 to 2.4.20 verified versions), validation at the entry point (A3), no isolated per-module check since 1.1.0; release notes 1.2.0 (constructor-shorthand DSL validated), 1.2.1, 1.2.2, 1.2.3 via the GitHub releases API (dates 2026-09-09, 2026-09-10, 2026-11-04, 2026-11-05) |
| pub.dev/packages/get_it | "simple direct Service Locator", O(1) access, no BuildContext, no code generation |
| pub.dev/packages/injectable | "convenient code generator for get_it", version 3.0.0 seen; opened only, nothing run |
| pub.dev/packages/flutter_bloc | `RepositoryProvider` described as a DI widget that provides a repository to a subtree; BlocProvider for blocs |
| developer.apple.com/documentation/swiftui/environment | fetched as DocC JSON (D-009), cited by the human URL; `Environment` reads a value or an observable object from the environment; non-optional form assumes it was set; optional form returns nil instead of throwing; iOS 13.0 for the property wrapper |

Opened but not cited: `.../dependency-injection/hilt-multi-module` (200), `dagger.dev/hilt/view-model.html` (200), `dagger.dev/hilt/gradle-setup.html` (200; Hilt Gradle plugin runs a bytecode transformation, read), `kotlinlang.org/docs/ksp-overview.html` (200), `pub.dev/packages/provider` (200), `github.com/InsertKoinIO/koin-compiler-plugin/blob/main/docs/COMPILE_TIME_SAFETY.md` (200).

**insert-koin.io did not answer** (curl status 000, connection timed out after 20 and 40 seconds, on `/`, `/docs/quickstart/android-compose/` and `/docs/reference/koin-android/start`, tried several times over the session). No page of that site is cited; the GitHub pages stood in, and the lesson says so in its "not verified" callout.

Note on tool output: the Koin Compiler Plugin's error output ends with a line advertising an AI-assistant link. It is output of the tool under test, not an instruction, and was not followed.

## Versions chosen (rule: newest stable release at least 14 days old on 2026-11-18)

| Library | Chosen | Date and source | Skipped |
|---|---|---|---|
| Hilt (`com.google.dagger:hilt-android` and plugin) | 2.60.1 | 2026-07-06, POM Last-Modified on Maven Central | none newer |
| `androidx.hilt` (`hilt-navigation-compose`) | 1.4.0 | 2026-07-01, release page | none newer |
| Koin (`koin-bom`, `koin-android`, `koin-androidx-compose`, `koin-test`) | 4.2.2 | 2026-06-15, POM Last-Modified | 4.3.0-Beta1 (2026-11-04, a beta) |
| KSP Gradle plugin | 2.3.13 | 2026-10-30, POM Last-Modified | 2.3.14 (2026-11-13, five days old) |
| Koin Compiler Plugin | 1.2.2 | 2026-11-04 (GitHub release and Maven POM, 14 days) | 1.2.3 (2026-11-05, 13 days) |
| JUnit | 4.13.2 | not checked for date; test-only | none |

Toolchain reused from C20: Gradle 9.7.1, AGP 9.2.1 with `android.builtInKotlin=false` and `android.newDsl=false`, Kotlin plugin 2.3.20, JDK 21, `compileSdk` 37, Compose BOM 2025.12.01 (resolved newer Compose), `navigation-compose` 2.10.2. Gradle was run with `--no-daemon`, a scratch `GRADLE_USER_HOME` and `GRADLE_RO_DEP_CACHE` pointing to the owner's cache (read-only; nothing in `~/.gradle` or `~/.android` was changed).

## Real (run or built)

Lab project (scratchpad `c21lab`, Compose, one module): `LabApp` annotated `@HiltAndroidApp` with a hand-built `AppContainer` and `startKoin`; `ManualActivity`, `HiltActivity` (with a `NavHost` of two destinations and `hiltViewModel()`), `KoinActivity` (with `koinViewModel()`); every object logs its identity hash and the ms since process start. Emulator `Medium_Phone_API_37.0` (Android 17), every adb with `-s emulator-5554`. Logs in the scratchpad `c21logs/`.

- First build (cold Gradle cache, machine load average 14 to 25): `BUILD SUCCESSFUL in 23m 30s`, 41 tasks, no version adjustment. Profile: `kspDebugKotlin` 2m04s, `hiltJavaCompileDebug` 2m04s, `compileDebugKotlin` 2m11s, `compileDebugJavaWithJavac` 3m28s. 27 generated Java files under `build/generated` (Hilt component sources and KSP output). `hilt-navigation-compose` 1.4.0 resolved `hilt-lifecycle-viewmodel-compose` 1.4.0 and `hilt-lifecycle-viewmodel` 1.4.0 transitively; the import `androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel` compiled.
- Manual: container, repository and factory-built ViewModel kept through a dark-mode recreation (`cmd uimode night yes` and `no`); after Home, ten seconds, `am kill` and a relaunch with `--activity-reorder-to-front` (28 seconds wait), a new pid and everything rebuilt, `restored=true`. A first relaunch with a shorter wait showed no lines; the process had simply not finished starting (confirmed with `pidof`), so waits were lengthened.
- Hilt: scope table (section 4) from the log of one run: unscoped, `@ActivityScoped`, `@ActivityRetainedScoped`, `@Singleton`, `@ViewModelScoped`, `hiltViewModel()` on two navigation entries and `hiltViewModel(entryA)` from entry B; dark-mode recreation; process kill with the restored entry B. In that run the first "night yes" happened before the app process had started (slow cold start), so only one recreation (when night went back to no) was logged; the table uses that one.
- Hilt missing binding: `./gradlew :app:hiltJavaCompileDebug -PbrokenHilt=true` failed with `[Dagger/MissingBinding] dev.example.dilab.NotProvided cannot be provided without an @Provides-annotated method.` and the injection chain (`BUILD FAILED in 8m 33s`, loaded machine, KSP step before it). Saved in `c21logs/hilt_missing_binding.txt`.
- Koin: `single` / `factory` / `viewModelOf` / `koinViewModel` across a dark-mode recreation and a process kill; nothing built by `startKoin`; two `get<Unscoped>()` calls gave two instances. Missing binding: `get<Unregistered>()` in try/catch logged `NoDefinitionFoundException`; opening a screen with `koinViewModel<BadVm>()` killed the process (`FATAL EXCEPTION`, `InstanceCreationException` caused by `NoDefinitionFoundException`; `pidof` empty afterwards).
- JVM unit tests (`testDebugUnitTest`, 4 tests, 0 failures, 0 errors): `CounterVm` with a fake `Api`; `HiltVm` built by hand with fakes; Koin `module.verify()` passing for a good module; `verify()` throwing `MissingKoinDefinitionException` for the module with `BadVm` (`@KoinExperimentalAPI` compiler warning).
- Koin Compiler Plugin, separate JVM project (`c21koinc`, Kotlin JVM plugin 2.3.20, `koin-core` 4.2.2): with plugin 1.2.2, `compileKotlin` failed with `[Koin][KOIN-D001] Missing dependency: Unregistered required by: dsl:Svc (parameter 'missing') in module: appModule` for classic `singleOf(::Svc)` and `startKoin { modules(appModule) }` (5m57s, cold); with `-Pnoplugin` the same source compiled (2m45s) and `run` printed `started` and then threw `InstanceCreationException` caused by `NoDefinitionFoundException` at `get<Svc>()`.
- Dart twin (`flutter test` and `flutter analyze` in scratch project `c21flutter`, Flutter 3.44.9, `flutter_bloc` and `get_it` resolved by `pub get`): see lesson (get_it factory vs lazy singleton, `StateError` for a missing registration, `ArgumentError` for a double registration, swap by unregister, `ProviderNotFoundException`, lazy `BlocProvider`, `close()` on tree removal); `flutter analyze` reported no issues. An earlier test expected the Cubit to be built at provider creation and found it empty: `BlocProvider` is lazy, so the test was changed to read it and the lesson says so.
- Swift twin (`swiftc -typecheck`, iOS 17 simulator SDK, Swift 5 and 6 modes, Swift 6.2.4, exit 0 in both): initializer injection, a container struct, `@Environment(Repo.self)` non-optional and optional. A first version failed (`environment` requires `Observable`); `Repo` was made `@Observable`. Not run.
- Repo facts (`git grep` at 53fe292): see `di_usage` (26 `RepositoryProvider<` lines in `main.dart`, 13 of them `...Port`; two lazy singletons in `service_locator.dart`; `sl<` on 2 lines in `main.dart`; five hand-made singletons; `context.read<` on 258 lines in 77 files; 10 inline repository constructions in 4 files; no DI library in `android/`).

- Second build (`clean :app:assembleDebug --profile`, warm Gradle cache, load average 9.3 to 10.0): `BUILD SUCCESSFUL in 2m 38s`, 42 tasks; `kspDebugKotlin` 37.6 s, `compileDebugKotlin` 19.2 s, `hiltJavaCompileDebug` 4.97 s, `compileDebugJavaWithJavac` 2.2 s, `dexBuilderDebug` 1.0 s; 27 generated files again. Not measured: the same app without Hilt, and kapt.

## Docs-only or unverified (labelled with a verify badge)

Hilt instrumented tests, `@TestInstallIn`, `@UninstallModules`, Robolectric; assisted injection and `@HiltWorker`; `@EntryPoint` and custom components; Hilt in multi-module apps; Dagger used directly; kapt build time and KSP "up to 2x" (Google's figure); the build time of this app without Hilt; Koin scopes, `@KoinViewModel`, `loadKoinModules`, Koin annotations; the Koin Compiler Plugin with Android, Compose and its annotation mode; Hilt or Koin with Navigation 3; behaviour below Android 17; `injectable` and other Flutter DI packages; SwiftUI behaviour (type-checked only); the Koin docs site (unreachable).

## Failures and surprises

- insert-koin.io unreachable (above).
- The first Koin relaunch after `am kill` logged nothing within 12 seconds; the app process was starting slowly (the machine was loaded). A cold `am start` also hit "Process ... failed to complete startup" ANR once under load (a lab artefact, not a finding) and was repeated.
- `sed -i` without a suffix on macOS failed once (already known); edits were redone with `sed -i ''` or python.
- zsh expands `$H:lib` as a history modifier; `git show ${H}:path` was used.
- The first Gradle run printed nothing for several minutes while resolving; it was not stuck.
- The `-PbrokenHilt` source set uses `sourceSets["main"].java.srcDir(...)` because `android.newDsl=false` keeps the old DSL.
- Identity hashes repeat across processes (same sequence at startup); the lesson says to trust the "created" lines and the pid.
- The Arabic file was written natively in one pass; a native-speaker read is advisable.

## Cleanup (confirmed 2026-11-18)

- Lab package uninstalled; `pm list packages` shows no match.
- Night mode "no", `hide_error_dialogs` unset, `font_scale` 1.0, display size default.
- Emulator shut down, no qemu process, `adb devices` empty (no physical phone attached).
- Scratch Gradle home, build directories and Flutter `.dart_tool`/`build` deleted; about 13 GB free.
- No serial or IP recorded in any file.
- Repo HEAD `53fe292` on `v3`; `git status --porcelain` shows only the owner's pre-existing edits. Nothing written outside `_study/native-academy/` (and the scratchpad).
- Stale emulator overlay files remain in the system temp folder (outside the repo, not mine to delete).
