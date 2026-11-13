# A23: fundamentals/caching-and-offline-first (verified 2026-11-13)

## Files
- src/content/docs/{en,ar}/fundamentals/caching-and-offline-first.mdx
- src/data/concepts/data.yaml: updated `http-cache` (verify resolved, RFC 9111 and MDN sources added, verified_on 2026-11-13); added `cache-freshness` (verify ios), `cache-validation` (verify ios), `cache-then-network` (verify notes), `single-source-of-truth` (verify flutter)
- src/data/repo-snapshot.yaml: added `cache_usage`

## Snippets run (lab in the session scratchpad, a23/lab)
- server.py: Python 3.9.6 http.server on 127.0.0.1:8088, /settings (ETag "vN", Cache-Control max-age=5, 304 on matching If-None-Match, 247-byte body), /bump
- curl 8.7.1: 200 (247 bytes), 304 (0 bytes), after /bump 200 with ETag "v2"
- client.dart (Dart 3.12.2, dart analyze clean), Client.kt (kotlinc 2.3.20, Java 21), main.swift (Swift 6.2.4, -swift-version 5 and 6): six-phase scenario, identical output except error class (SocketException, ConnectException, URLError -1004) and age (0 to 1 s)
- sot.dart: single-source-of-truth with a fake fetch; the failed refresh leaves the last data
- Server left stopped (pgrep count above is 0).

## Docs-only
Dio custom interceptor and dio_cache_interceptor options; OkHttp Cache builder; URLCache and URLRequest.CachePolicy table; Room Flow; SwiftData @Query. App Transport Security in an app bundle was not tested (Verify badge in the lesson). Transparent revalidation by URLCache was not tested (the lab sets If-None-Match by hand).

## Sources opened 2026-11-13
RFC 9111, RFC 9110, MDN HTTP caching, OkHttp docs/features/caching.md, pub.dev dio and dio_cache_interceptor, Apple DocC (URLCache, URLRequest.CachePolicy, URLError.cannotConnectToHost, App Transport Security keys, SwiftData Query), Android offline-first and Room async-queries pages.

## Notes for the parent
- The existing `persistence_usage` snapshot key calls the calendar Hive box a "cache"; it holds the user's own entries (user data). Not edited by this fork.
- Strings/timings from one run (age, error class names, -1004, curl lines) are flagged in a verify callout in the lesson.
