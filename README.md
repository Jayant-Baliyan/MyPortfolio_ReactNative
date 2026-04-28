# MyPortfolio (React Native)

A personal **portfolio mobile app** built with **React Native + Expo** using **Expo Router** (file-based routing).  
It showcases my profile, an “About Me” section, education details, and a contact page with social links + a simple contact form.

- **Author:** Jayant Baliyan  
- **Framework:** Expo (React Native)  
- **Routing:** `expo-router` (Tabs + Stack)

---

## Features

- **Tab navigation** with 4 screens:
  - **Home**: Intro + profile image
  - **About Me**: Short bio + hobbies list
  - **Education**: Table-like list of academic milestones
  - **Contact**: Contact form + quick links to LinkedIn/GitHub/Instagram
- Uses **SafeAreaView** for proper layout on devices
- Uses **Expo Linking** to open social profiles

---

## Tech Stack

- **React Native**
- **Expo**
- **TypeScript**
- **Expo Router**
- Expo libraries like:
  - `expo-linking`
  - `expo-image`
  - `expo-splash-screen`
  - `expo-vector-icons` (installed)

---

## Screens / Routes

This project uses Expo Router with a Stack wrapping a Tabs navigator.

### Root stack
- `app/_layout.tsx`  
  Loads the `(tabs)` navigator (header hidden)

### Tabs
Defined in `app/(tabs)/_layout.tsx`:

| Tab | Route file | Title |
|-----|------------|-------|
| Home | `app/(tabs)/index.tsx` | Home |
| About | `app/(tabs)/aboutme.tsx` | About Me |
| Education | `app/(tabs)/education.tsx` | Education |
| Contact | `app/(tabs)/contact.tsx` | Contact |

---

## Getting Started

### 1) Install dependencies
```bash
npm install
```

### 2) Start the project
```bash
npx expo start
```

You can run it on:
- Expo Go (quick testing)
- Android Emulator
- iOS Simulator (macOS)
- Web (Expo web)

Useful scripts (from `package.json`):
```bash
npm run start
npm run android
npm run ios
npm run web
npm run lint
```

---

## Assets

App icon and images are in:
- `assets/images/`

Includes (used for app icon / tabs / profile / social icons), e.g.:
- `AppLogo.png`
- `home.png`, `about.png`, `edu.png`, `contact.png`
- `personpic.png`
- `linkedin.png`, `github.png`, `insta.png`

---

## Notes (current behavior)

- The **Contact form** validates empty fields and shows an alert with submitted values (local-only).  
  It does not send data to a backend yet.
- Social buttons open:
  - LinkedIn: `https://www.linkedin.com/in/jayant-baliyan/`
  - GitHub: `https://github.com/Jayant-Baliyan`
  - Instagram: `https://www.instagram.com/_jayantbaliyan/`

---

## Project Structure

```text
.
├── app/
│   ├── _layout.tsx
│   ├── modal.tsx
│   └── (tabs)/
│       ├── _layout.tsx
│       ├── index.tsx
│       ├── aboutme.tsx
│       ├── education.tsx
│       └── contact.tsx
├── assets/
│   └── images/
├── components/
├── constants/
│   └── theme.ts
├── hooks/
├── scripts/
├── app.json
├── package.json
└── tsconfig.json
```

---

## License
No license specified yet. Add a `LICENSE` file if you want to make it open-source.
