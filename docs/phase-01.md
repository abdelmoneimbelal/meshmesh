# Meshmesh — Phase 01: Foundation, Branding & Design System

**Build:** versionCode 1 · versionName 1.0 · package `com.instinct.meshmesh`
**Scope:** foundation, identity, design system, localisation, navigation. No learning content, no AI, no accounts.

## 1. The stack, and why

| Layer | Choice | Why |
|---|---|---|
| UI | React 18 + TypeScript | Component model with one-way data flow; types keep the design system honest across phases |
| Bundler | esbuild | Single command, no config, produces one JS + one CSS file |
| Runtime | Android WebView inside a single-activity shell | The only mobile runtime this environment can package end to end: `aapt2` → `javac` → `d8` → `apksigner`, no Gradle, no Android Studio, no Xcode |
| Styling | CSS custom properties (design tokens) | One file owns every colour, space, radius and shadow; light and dark are two blocks, not two code paths |
| State | React state + `localStorage` | Phase 01 has no server. Nothing here claims otherwise |
| Tests | `node:test` for logic, headless Chrome for rendering | Both run here, today, with no extra infrastructure |

**Verified:** the build produces a signed apk that `aapt2 dump badging` reports as `com.instinct.meshmesh`, versionCode 1, versionName 1.0, minSdk 23, targetSdk 34. **Assumption:** a WebView shell is fast enough for the lesson player in later phases; that is measured when the player exists, not now.

## 2. Branding

- Name **Meshmesh**, tagline **Learn English with Meshmesh!**
- Mascot: ginger kitten — ginger-orange fur, cream muzzle/chest, large eyes, small pink nose. One artwork, four moods (idle, happy, cheer, sad), drawn once in `src/brand/mascot.tsx` and reused everywhere. The launcher icon is the same face on the ember tile.
- Brand ember `#FF6A2B` over a warm paper canvas, charcoal ink, no second accent competing with the mascot.

## 3. Design system

- Tokens: colour (18 per theme), spacing (4–56), radius (12/18/26/34/pill), type scale (34/24/19/15/13/11), elevation (two floating shadows only).
- Components: `Screen`, `Card` (+ hero), `Button` (4 variants, disabled state), `IconButton`, `Field`, `Input`, `Chip`, `Seg`, `Bar`, `Ring`, `Dialog`, `Skeleton`, `Empty`, `ErrorNote`, `Note`, `Splash`.
- Modern by construction: hairline borders instead of drop shadows on cards, a floating blurred pill for navigation, a large display type step with tight tracking, generous radii, and one strong colour moment per screen.

## 4. Localisation

`t(ar, en)` with an interface-language store that writes `<html lang>` and `<html dir>`. Arabic is the default; switching to English flips the whole layout to LTR immediately. The learning language is fixed to English and is shown as a separate, independent row in Settings.

## 5. Navigation

Five destinations in the bar — Home, Learn, Practice, Progress, Profile — and Settings pushed from the Home header and from Profile. Six destinations, every one reachable, no dead ends.

## 6. What is real, and what is an empty state

- Real: branding, themes, localisation, navigation, all components, settings persistence, splash.
- Empty states, labelled as such in the UI: the daily lesson card on Home, Learn, Practice, and the Progress numbers (real zeros for a new account, not invented data).

## 7. Known issues

1. WebView shell: no native navigation gestures, no predictive back.
2. The launcher icon is an adaptive vector only; no legacy PNG densities, so pre-Android 8 devices fall back to the system default.
3. `color-mix()` is used for the nav backdrop; on very old WebViews it degrades to a solid surface.
4. No RTL screenshot review at 360 px yet; only 390 px is covered by the render test.
5. Accounts, sync, content, audio and AI are not part of this phase and are not simulated anywhere.

## 8. Delivery rules in force

Every version gets its own release, its own tag, its own name and a bumped versionCode so it installs over the previous build.
