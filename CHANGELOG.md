# Changelog

All notable changes to **eventpub-hooks** will be documented in this file.

## [Unreleased]

### ⚡ Improvements
- Added Windows, macOS, and Linux CI workflow (`typecheck`, `build`, and unit tests).
- Added automated GitHub Release workflow with tarball packaging, SHA-256 checksums, and optional npm publish.
- Added zero-dependency Node unit test suite (`test/index.test.mjs`).

## 1.0.2 - 2024-09-21

### 🐛 Fixes
- Adjusted `usePubSub` configuration parameter handling (`Partial<PubSubConfig>`).

## 1.0.1 - 2024-09-16

### ✨ Features
- Initial release of lightweight framework-agnostic Pub/Sub hooks (`publish`, `publishSync`, `publishAll`, `publishAllSync`, `subscribe`, `unsubscribe`, `clear`, `debug`) with async timeout protection and subscriber caps.
