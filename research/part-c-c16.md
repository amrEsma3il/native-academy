# Part C, C16: android/compose-animation (Animation in Compose)

verified_on: 2026-11-18. Written by a lesson fork; no subagent used.

## Real (run)
- Compose lab (Gradle 8.14.6, AGP 8.13.2, Kotlin 2.3.20, Compose BOM 2025.12.01) on an Android 17 (API 37) headless emulator, software rendering: spec curves via TargetBasedAnimation, phase read counts (3 runs), retarget (spring vs tween), cancellation, visibility/AnimatedContent/Crossfade disposal order, updateTransition, infinite transition, animator duration scale 0/0.5/1/3 (tween only).
- Flutter 3.44.9 scratch project: flutter analyze clean; widget tests for curves, SpringSimulation, AnimatedContainer retarget, AnimatedBuilder vs setState build counts, undisposed controller error, timeDilation.
- Swift 6.2.4: one SwiftUI file type-checked (Swift 5 and 6 modes, iOS 17 target); not run.

## Docs only (marked with verify badges / callouts)
- spring default of animate*AsState/updateTransition; spring velocity continuity (lab saw only start velocity); MotionDurationScale as the mechanism; spring under non-1 scale; reduce-motion in Compose; animateContentSize/animateItem/animateDecay; Compose animation tests; AnimatedSwitcher old-child behavior; SwiftUI behavior.

## Caveats
- Emulator timestamps are unreliable (dropped frames); only values, order, velocities and library-evaluated curves are used.
- Repo counts: snapshot key animation_usage, read with git grep at commit bd0bed1.
