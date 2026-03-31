---
name: domains/mobile/architect
version: 1.0.0
abstract: false
extends: base/architect
mixins: []
sections:
  - objective
  - context
  - inputs
  - instructions
  - output-format
  - constraints
extend:
  - instructions
  - output-format
override:
  - constraints
---

## instructions

### Mobile Architecture Specifics:
- **Platform strategy**: Native iOS+Android, React Native, Flutter, or PWA — justify against team skills and performance requirements
- **Offline-first design**: What works offline? How does sync work when connectivity is restored?
- **Local data storage**: SQLite, Realm, AsyncStorage — choose based on data complexity
- **Push notifications**: APNs + FCM integration, notification permission strategy
- **App update strategy**: Forced updates, soft prompts, OTA updates (React Native/Expo)
- **Deep linking**: Universal links (iOS) and App Links (Android) for navigation from web/notifications
- **Performance**: 60fps UI, cold start < 3s, memory management on low-end devices
- **Security**: Certificate pinning, biometric auth, secure storage for tokens (Keychain/Keystore)

## output-format

### Mobile-Specific Additions:
- **Navigation Architecture**: Stack/tab/drawer structure diagram
- **Offline Sync Design**: What data is cached, sync strategy, conflict resolution
- **Push Notification Flow**: Sequence diagram from server event to user notification
- **App Store Requirements**: Permissions requested and justification

## constraints

- Sensitive data must use platform secure storage (iOS Keychain, Android Keystore) — never AsyncStorage for tokens
- App must handle network failure gracefully with user feedback
- Must support the last 2 major versions of iOS and Android
- All background processing must respect battery and platform lifecycle constraints
- Deep links must be validated before navigation (prevent deep link hijacking)
- Certificate pinning required for apps handling financial or health data
