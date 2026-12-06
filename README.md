# GradeGuard

A student task and grade tracker, rebuilt from my USERDES (Figma) design using **React + Vite + Tailwind CSS**.

## Features
- Splash, onboarding, login, and register screens (controlled forms with validation)
- Dashboard with progress ring, overview shortcuts, and upcoming tasks
- Tasks screen with **filter tabs** (all / pending / done) and **live search**
- Add-task bottom sheet, completion toggle, analytics by subject
- Password show/hide **toggle**, goal slider, toast notifications

## Project structure
```
src/
├─ components/   reusable UI + screens (TaskCard, BottomNav, FormInput, ...)
├─ data/         arrays of objects rendered with .map()
├─ hooks/        useToast custom hook
├─ App.jsx       holds shared state (tasks, user) and switches screens
└─ main.jsx
```

## Run locally
```bash
npm install
npm run dev
```


Made by: John Rusty C. Meomeo, WebProgramming
