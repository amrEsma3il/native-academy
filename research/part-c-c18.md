# Part C, C18 `android/viewmodel-stateflow` (2026-11-18)

Repo reads were read-only at HEAD `53fe292` on `v3` (`git grep` counts, commands in the snapshot key `viewmodel_state_usage`). Nothing was written outside `_study/native-academy/` and the scratchpad; no Flutter or Gradle command ran in the repo.

## Pages opened (cited only these)

| URL | Result |
|---|---|
| developer.android.com/topic/libraries/architecture/viewmodel | 200, no redirect; ViewModel lifetime (owner list), SavedStateHandle across process death, viewModelScope, onCleared, best practices (no Context, do not pass down, screen level) |
| .../viewmodel/viewmodel-savedstate | 200; SavedStateHandle data stored as a Bundle, supported types, `saved {}` delegate shown |
| .../saving-states | 200; configuration change and system-initiated process death described |
| developer.android.com/develop/ui/compose/state-saving | 200; state saved on both events |
| developer.android.com/topic/architecture/ui-layer/events | 200; ViewModel events should always result in a UI state update, `userMessageShown()` example, warning against Channels and similar streams |
| .../ui-layer/stateholders | 200 (read, cited) |
| developer.android.com/topic/libraries/architecture/coroutines | 200; ViewModelScope cancelled when the ViewModel is cleared |
| developer.android.com/kotlin/flow/stateflow-and-sharedflow | 200; StateFlow needs an initial value, does not stop collecting at STOPPED unlike LiveData, repeatOnLifecycle, WhileSubscribed, stateIn |
| .../reference/kotlin/androidx/lifecycle/compose/collectAsStateWithLifecycle.composable | 200; collects while lifecycle is at least minActiveState (default STARTED); the Flow-with-lifecycle overload says "Added in 2.10.0" |
| kotlinlang.org/api/kotlinx.coroutines/.../-state-flow/ | 200; conflation, equality-based suppression, `update` atomic |
| kotlinlang.org/api/.../-sharing-started/-companion/-while-subscribed.html | 200; stopTimeoutMillis default 0, replayExpirationMillis |
| pub.dev/documentation/bloc/latest/bloc/Cubit-class.html and BlocBase/emit.html | 200; "emit does nothing if the state being emitted is equal to the current state" |
| pub.dev/packages/flutter_bloc, pub.dev/packages/hydrated_bloc | 200 |
| developer.apple.com swiftui/state, swiftui/scenestorage, observation/observable(), swiftui/managing-model-data-in-your-app | fetched as DocC JSON (D-009), cited by the human URL; availability iOS 13.0, 14.0, 17.0, 17.0 |
| developer.android.com/topic/libraries/architecture/viewmodel/viewmodel-scope | 404, not cited |

## Real (run or built)

Lab project (scratchpad `c18lab`, copied from C16's): AGP 8.13.2, Kotlin 2.3.20 with the Compose plugin, Gradle 8.14.6, compileSdk 36, minSdk 24, BOM 2025.12.01, activity-compose 1.12.0, `lifecycle-viewmodel-compose` and `lifecycle-runtime-compose` 2.10.0 (online build, first one 3 min 24 s; the dependency download is why the C17 scratch Gradle home was copied and reused). One `MainActivity` picks the experiment from an intent extra (`--es exp life|flow|events`, plus `--es started` and `--es collect` for flow). Emulator `Medium_Phone_API_37.0` (Android 17), headless, every adb command with `-s emulator-5554`. Log tag `VmLab`.

- life: instance names carry a serial and the process id (`vm#2@pid7113`) because `identityHashCode` repeated across processes. Three INC taps: count/plain/handle/remember/saveable all 3. `cmd uimode night yes` (configuration change): Activity onDestroy changing=true, new onCreate saved=true, same VM (no second init), remember 0, everything else 3; the composable `LaunchedEffect` loop was cancelled (tick 18) while the `viewModelScope` ticks continued 17 to 20. Home then `am kill` (pidof empty), `am start`: new pid, VM init again with `handle saved=4`, count 0, plain 0, remember 0, saveable 4, handle 4. Back key: viewModelScope cancelled (finally ran), onCleared, onDestroy finishing=true. A first run was started with a launcher intent without extras (`keys=[saved]`); the clean run shows `keys=[exp, saved]` (Intent extras are in the handle).
- flow: `stateIn(viewModelScope, X, -1)` upstream logging START/STOP, rotation, Home 10 s, return, Back. WhileSubscribed(5000) + lifecycle: no STOP at the rotation, STOP 5.0 s after onStop (39.551 to 44.575), START on return. WhileSubscribed(5000) + plain collectAsState: no STOP on Home, STOP only at onCleared. WhileSubscribed() + lifecycle: STOP and START at the rotation (0.4 s gap). Eager and Lazily were wired in the lab code but not run.
- events: four carriers (state never cleared, state cleared by messageShown(), buffered Channel with receiveAsFlow, MutableSharedFlow replay 0) collected under repeatOnLifecycle(STARTED) for the last two. Scenario 1: all four shown once; after a rotation only A replays. Scenario 2: SEND_IN_4S then Home, the send happened while stopped: B delivered once on return, A and D shown on return (D cleared), C lost; rotation again: A replays (#2). The first events run (before D was added) gave the same A/B/C results.
- JVM (kotlinc, kotlinx.coroutines 1.10.2): equal data class values suppressed, slow collector saw [0, 5], `value = value + 1` 88608 against `update` 100000 (100 coroutines x 1000, Dispatchers.Default; the 88608 varies per run), late collector: SharedFlow no value, StateFlow 5, stateIn WhileSubscribed(300 ms): second collector inside the timeout did not restart the upstream, STOP 300 ms after the last collector left.
- Flutter twin: scratch project `flutter create --empty --platforms=android c18flutter` with flutter_bloc ^9.1.0 and equatable ^2.0.5 (resolved versions in its lock file), Flutter 3.44.9: `flutter analyze` No issues; widget tests print the logs in the lesson (parent rebuild keeps the Cubit, provider removal closes it, emit after close throws StateError, equal state ignored, Timer ran until close() cancelled it, `isClosed` guard skipped an emit after close). One earlier run showed the `build count=1` line after the `same state` marker because the stream event was delivered on the next pump; the test was changed to pump twice, and the log in the lesson is from the rerun.
- Swift: `VmTwin.swift` (`@MainActor @Observable` model, `@State`, `@SceneStorage`, `.task(id:)`): `swiftc -typecheck -parse-as-library -target arm64-apple-ios17.0-simulator` with `-swift-version 5` and `6`, Swift 6.2.4: exit 0, no output. Not run.
- Repo facts (read-only `git grep`, HEAD 53fe292): `extends Cubit<` 59 lines in 59 files, `extends Bloc<` 0, Hydrated 0, RestorationMixin 0, `extends Equatable` 58 lines in 37 files, `emit(` 347 lines, `BlocProvider(` 12, `BlocProvider<` 53 lines in 9 files, `BlocProvider.value` 8 in 7 files, `MultiBlocProvider` 4, `BlocBuilder<` 99 in 65 files, `BlocListener<` 30 in 18, `Future<void> close()` 17, `isClosed` 56 lines in 24 files (`if (isClosed) return` 23 lines), `StreamSubscription` 30, `Timer.periodic` 6, `effectRevision` 86 lines in 31 files, `SharedPreferences` 50 lines in 25 files, `get_it` in one file, no ViewModel in the one Kotlin file.

## Docs-only or unverified (labelled in the lesson text and with a verify badge)

- A Channel losing an event (docs warning only; the lab showed it delivering in two scenarios).
- ViewModel best-practice rules, `rememberViewModelStoreOwner`, the `saved {}` delegate, how the default factory fills a SavedStateHandle parameter, saved-state size limits.
- `buildWhen`'s Compose replacement; StateFlow with in-place mutation (reasoned from equals, not run); why 5000 is a good timeout (my reading); LiveData beyond the StateFlow page's text.
- The Back-key column of the lifetime table for rememberSaveable and the handle (the app was not relaunched after Back).
- SwiftUI behaviour; versions other than those in `appliesTo`.
- `CounterUi` with `userMessage` in the Android tab is a condensed version of the lab's D carrier, not built as written.

## Failures and surprises

- First build failed (`viewModelFactory` and `initializer` need their own imports from `androidx.lifecycle.viewmodel`); fixed, rebuilt offline in 1 to 2 minutes.
- "System UI isn't responding" dialog on the slow emulator hid the app from `uiautomator` (INC not found). Fixed with `settings put global hide_error_dialogs 1` for the lab (was `null`), deleted afterwards (reads `null`).
- `adb shell log` with parentheses in the marker text gave a shell syntax error; markers use underscores.
- The emulator was shut down once (cleanup check), then rebooted to add the cleared-message carrier D after the docs showed it is the recommended pattern; the first events run is therefore superseded by the second.

## Cleanup (confirmed)

- Lab package `dev.example.vmlab` uninstalled (`pm list packages` 0 lines) after each emulator session.
- Emulator settings: night mode `no` before and after; `font_scale` 1.0 (never changed); `hide_error_dialogs` deleted (reads `null`); no display size or density override.
- `adb emu kill`; afterwards no `qemu-system` process and no device listed. No physical phone was attached; every command used `-s emulator-5554`. No serial or IP is recorded.
- Gradle ran with `--no-daemon`; the scratch Gradle home, lab build folders and Flutter scratch build output were deleted at the end (see the parent's gate for disk numbers).
- Repo status at the end: HEAD `53fe292`, empty `git status --porcelain`.
