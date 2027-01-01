# Flashcard Quiz

A focused, mobile-first flashcard app built with Expo, React Native, TypeScript, Expo Router, and React Native Firebase. Create a personal study deck, review cards with an animated answer reveal, and keep your library in sync across sessions.

## Features

- Anonymous Firebase Authentication in the background; there are no login or registration screens.
- User-scoped Firestore storage at `users/{userId}/flashcards/{flashcardId}`.
- Live flashcard updates with create, read, update, and delete operations.
- Study mode with animated question/answer flips, progress, and boundary-aware navigation.
- Searchable flashcard management with edit and delete confirmation.
- Validated add and edit forms with loading and error feedback.
- Light and dark appearance, safe-area-aware layouts, and accessible controls.

## Requirements

- Node.js and npm
- Android Studio with an emulator, or a connected Android device
- An Expo development build (React Native Firebase does not run in Expo Go)

The project uses the existing Firebase Android configuration. Keep `google-services.json`, the Android application ID, and the native Firebase setup in place. Anonymous Authentication must be enabled in Firebase, and Firestore rules should restrict access to each authenticated user's own `users/{userId}/flashcards` collection.

## Install and run

From the project root in Windows PowerShell:

```powershell
npm.cmd install
npx.cmd expo run:android
```

The Android command builds and installs the native development app. After the first build, start Metro for the development client with:

```powershell
npx.cmd expo start --dev-client
```

To rebuild the native app after changing native dependencies or configuration:

```powershell
npx.cmd expo run:android
```

## Quality checks

```powershell
npx.cmd expo lint
npx.cmd tsc --noEmit
```

## Project layout

- `src/app/` — Expo Router home, study, manage, add, and edit screens.
- `src/components/` — shared cards, forms, buttons, progress, and feedback UI.
- `src/context/` and `src/hooks/` — anonymous auth state and live flashcard state.
- `src/firebase/` and `src/services/` — Firebase instances and data operations.
- `src/types/`, `src/constants/`, and `src/utils/` — shared data types, theme, and validation.
