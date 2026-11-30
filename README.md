# FitTrack

A small web app for planning and running workouts.

- Create workouts made of exercises.
- Each exercise is either **Reps** (tap ✓ when the set is done) or **Timer** (counts down on its own).
- Set sets, reps or work seconds, and rest per exercise.
- **Start** runs the workout: get-ready countdown, work, rest, next — with beeps, vibration and screen kept awake.

Everything is stored in `localStorage`. No accounts, no network calls.

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

`public/sw.js` only exists to remove the service worker older versions installed.
