# project structure

```
index.html            app shell
v5.html               same shell, kept so old links and installs open the current version
versions.html         how to add the app to the home screen
styles/app.css        base styles and tokens, light and dark themes
styles/v7.css         v7 styles on the same tokens
styles/v10.css        v10 styles on the same tokens
src/
  main.js             entry point: startup order and first render
  state/store.js      shared state (stored data, UI state, language)
  core/               pure logic, no UI
    text.js           bilingual strings, typography
    dates.js          app clock, day keys, formatting
    storage.js        localStorage load and save
    move.js           takes entries along when the app moves to a new address
    catalog.js        symptoms and food catalog
    lexicon.js        free text → symptoms, food, medications, procedures, time
    context.js        weather, steps, cycle
    entries.js        diary entries
    insights.js       coincidences, stats, doctor summary
  app/                actions and commands
    actions.js        logging, sheets, toasts
    commands.js       commands by phrase ("history", "english")
    demo.js           sample data for testers
  ui/                 Preact components of the earlier versions
  v7/                 v7: daily check-in
    model.js          my symptoms, check-in, medications, coincidences, doctor summary, sample
    app.js            v7 screens
  v10/                v10: current version, on the v7 data model
    app.js            screens: onboarding, check-in, today, past days, simple screen, patterns, for the doctor, settings
    icons.js          svg icons
  services/weather.js Open-Meteo, temperature only
  lib/preact.js       Preact + htm
assets/               fonts, icons, QR codes
docs/                 readme images, this file
```

earlier versions (v5–v7) can no longer be opened, their code stays for reference.

## run locally

```sh
npm install
npm start          # http://localhost:5173
npm run check      # lint + format check
```

there is no build step: any static server works, for example `python3 -m http.server`.
