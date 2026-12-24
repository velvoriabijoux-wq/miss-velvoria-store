# MISS VELVORIA Mobile App

Separate Expo / React Native app for Android and iOS. The storefront remains untouched.

## Safety and architecture

- The app uses the existing Supabase project and its Row Level Security policies.
- The mobile client contains only the public publishable/anon key. Never add a service-role key or other server secret.
- Admin tools require a Supabase Auth user whose ID exists in `admin_profiles`.
- Guest nickname and avatar are stored locally with SecureStore; they are not a cloud identity and may be lost when the app is removed or the device changes.
- Editorial images and videos are public media in the `velvoria-products` bucket. Upload only content intended for public viewing.
- Prayer checklist, dhikr counter, and Quran page counter are manual trackers, not prayer-time notifications or verified religious data.
- No member-to-member messaging or member-uploaded public posts are included in this foundation.

## Current features

- Arabic-first home, beauty, routine, journal, challenges, soul, boutique, and magazine screens.
- Guest profile with local nickname and avatar.
- Admin-only editorial studio for image/video uploads, immediate publishing, scheduling, and archiving.
- Magazine refreshes when opened and supports pull-to-refresh.
- Supabase-backed public content and product foundations.

## Local development

From this directory:

```bash
npm install
npx expo install --check
npm run typecheck
npx expo start
```

## Android test build

1. Install EAS CLI: `npm install -g eas-cli`.
2. Sign in with the app owner's Expo account: `eas login`.
3. From `mobile-app/`, run `eas build --platform android --profile preview`.
4. Install the generated APK on an Android phone and test all screens, admin login, media upload, and scheduled publishing.

The first EAS build may ask to link or create an Expo project and configure Android signing. Do not share account passwords or signing secrets in chat.

## Release

Use `eas build --platform android --profile production` only after device testing, privacy/legal review, and owner approval. Production builds are not automatically published to Google Play.
