# Progress

Last updated: 2026-11-03. State: **Phase 1 complete, waiting at the gate for the user's approval.** Do not start Part A lessons until approved.

## Git baseline (use for every gate report)

Taken 2026-11-03 with `git status --porcelain` in `/Users/amresmail/work/lnastaqim`, HEAD `418f026` on `improve/calendar-rework`, after the Flutter 3.44.9 upgrade and before writing Phase 1:

```
 M ios/Runner.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M ios/Runner.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M lib/features/calender/presentation/view/screens/calender_view.dart
 M lib/features/calender/presentation/widgets/calendar_day_panel.dart
 M lib/features/calender/presentation/widgets/calendar_month_view.dart
 M lib/features/calender/presentation/widgets/calendar_texts.dart
 M macos/Flutter/GeneratedPluginRegistrant.swift
 M macos/Podfile
 M macos/Runner.xcodeproj/project.pbxproj
 M pubspec.lock
 M test/features/calender/calendar_page_test.dart
?? docs/calendar_plan.md
?? lib/features/calender/presentation/widgets/calendar_entry_sheet.dart
?? lib/features/calender/presentation/widgets/entry_color_resolver.dart
?? test/features/calender/calendar_entries_ui_test.dart
?? test/features/calender/failures/
?? test/features/calender/goldens/calendar_day_panel_dark.png
?? test/features/calender/goldens/calendar_day_panel_light.png
```

`_study/` is excluded through `.git/info/exclude`, so this site never appears in git status.

Gate check, 2026-11-03 (end of Phase 1): HEAD is now `6b06809` ("feat(calendar): add marks and notes…", committed by the user during this session). The calendar entries left the list because they were committed; nothing new appeared. Current status = the baseline minus those committed calendar files:

```
 M ios/Runner.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M ios/Runner.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M macos/Flutter/GeneratedPluginRegistrant.swift
 M macos/Podfile
 M macos/Runner.xcodeproj/project.pbxproj
 M pubspec.lock
?? docs/calendar_plan.md
```

## Done

- Docs: CLAUDE.md, PROGRESS.md, DECISIONS.md (D-001…D-021), DESIGN.md, DEPLOY.md, CONTENT_MAP.md (generated), research/part-a.md.
- Repo re-scan after the Flutter 3.44.9 upgrade → `src/data/repo-snapshot.yaml` (scanned_on 2026-11-03, commit 418f026); old vs new in DECISIONS D-013.
- Site scaffold: Astro 7.4.1 + Starlight 0.42.6, ar (rtl, default) + en, self-hosted fonts, light/dark, Pagefind search, root redirect that remembers the language.
- Components: LessonHeader, LessonComplete, Callout (6 types), Verify, ConceptTable, RepoSnapshot, Task/Criteria/Hint/Solution, Quiz/Question, FeedsInto, Mermaid, figures/StartupStacks, CompareExplorer, Roadmap, ProgressDashboard, GlossaryList, Timeline.
- Widgets on the shared `NaElement` base: LifecycleStepper, MainThreadTimeline (used in the lesson), RecomposeVsRebuild, ConstraintsPlayground (draft `widget-lab` page only, D-010).
- Data: curriculum.yaml (171 lessons, 8 Parts), 60 concepts (all with sources + verified_on), glossary (21), timeline (16 verified events), milestones (M1–M11), repo snapshot.
- Reference lesson `fundamentals/app-startup-first-frame` in en and ar, every template section.
- Pages: home, roadmap, progress, compare, glossary, timeline (ar + en).
- Checks: `scripts/check-all.mjs` (9 checks), `scripts/content-map.mjs`, Playwright (`tests/site.spec.ts`, `tests/search.spec.ts`, `tests/screenshots.spec.ts`) through `scripts/run-e2e.mjs`, served by `scripts/serve-dist.mjs`.
- `npm run check` passes (see the gate report in the conversation).

## Next (after approval)

Part A, one lesson pair at a time, in curriculum order: `history-of-mobile-os` first. Before Part A's gate, a fact-check subagent covers that Part's claims → research/part-a.md.

Open items:
- `kotlinc` is not installed yet; needed from Part B (`brew install kotlin`, by the user).
- Optional: approve the `fsevents` install script (D-002) only if dev-server file watching misbehaves.

## Resume from zero

```sh
cd /Users/amresmail/work/lnastaqim/_study/native-academy
npm ci                      # or: npm install --before=2026-10-20T23:59:59Z (keeps the D-002 rule)
npm run dev                 # http://localhost:4321/ar/  (widget-lab draft: /en/widget-lab/)
npm run check               # astro check + build + content checks + Playwright
npm run screenshots         # test-results/screenshots/*.png
npm run content-map         # after editing src/data/curriculum.yaml
node scripts/check-all.mjs rtl bidi   # a subset of checks
```

Playwright uses the installed full Chromium (`npx playwright install chromium` if it is missing).

## Repo re-scan (read-only)

Never run `flutter pub get`, build or clean in the repo.

```sh
cd /Users/amresmail/work/lnastaqim
git status --porcelain; git log --oneline -3
flutter --version
grep -E "^(  )?(flutter|sdk):" pubspec.yaml
cat android/gradle/wrapper/gradle-wrapper.properties | grep distributionUrl
grep -nE "com.android.application|org.jetbrains.kotlin" android/settings.gradle.kts
grep -nE "compileSdk|minSdk|targetSdk|ndkVersion|jvmTarget|namespace|applicationId" android/app/build.gradle.kts
grep -n "IPHONEOS_DEPLOYMENT_TARGET\|SWIFT_VERSION" ios/Runner.xcodeproj/project.pbxproj | sort -u
/usr/libexec/PlistBuddy -c Print ios/Runner/Info.plist | head -60
sed -n 1,80p lib/core/bootstrap/app_initializer.dart
```

Then update `src/data/repo-snapshot.yaml` (scanned_on, commit, facts) and record the old-vs-new differences in DECISIONS.md.
