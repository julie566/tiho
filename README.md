<p align="center">
  <img src="docs/readme/hero.svg" alt="tiho: a companion for people with MS" width="720">
</p>

<h1 align="center">tiho</h1>

<p align="center">
  a companion app for people with multiple sclerosis: one input line for the day, a check-in with one question per screen, a summary for the doctor
</p>

<p align="center">
  <a href="https://tiho.julieworks.com"><b>open the prototype →</b></a>
  &nbsp;·&nbsp;
  <a href="https://tiho.julieworks.com/versions.html">add to home screen</a>
</p>

<p align="center">
  <img alt="web app, works from the home screen" src="https://img.shields.io/badge/web%20app-home%20screen-E29870?style=flat-square">
  <img alt="preact and htm, no build step" src="https://img.shields.io/badge/preact%20%2B%20htm-no%20build%20step-673AB8?style=flat-square&logo=preact&logoColor=white">
  <img alt="russian and english" src="https://img.shields.io/badge/languages-ru%20%2B%20en-3178C6?style=flat-square">
  <img alt="entries stay on the device" src="https://img.shields.io/badge/entries-stay%20on%20the%20device-0e1014?style=flat-square">
</p>

---

## what it does

- **takes one line:** say or type how you feel, or add a food photo. symptoms, meals, medications, procedures and time are saved from it, with no forms to fill
- **asks one question per screen:** a daily check-in on your own symptoms. every answer says what it means for the day, for example "it gets in the way of usual things"
- **keeps medications:** daily, on set days or as needed. a missed day can be filled in later from past days
- **shows patterns:** what tends to happen together with heat, cycle, food or activity. it never claims a cause
- **builds a summary for the doctor:** how the days went, symptoms, medications, procedures and your questions for 2 weeks, a month or 3 months, to show or copy
- **gets simpler on hard days:** one question, by voice or by tap. it turns on after the answer "very hard" and off again when that answer changes
- **lets you take it back:** a note saved by mistake is deleted on its own card, the last entry right from the today screen, and a deleted entry can be brought back

<p align="center">
  <img src="docs/readme/screens.png" alt="four screens of the app: today, a check-in question about fatigue, patterns, and the summary for the doctor" width="900">
</p>

## the app

| screen | what's on it |
|---|---|
| **today** | the day's check-in, medications to mark, today's entries, the input line |
| **check-in** | how the day is, then each of your symptoms, activity and medications, one question at a time |
| **past days** | the last 14 days, any of them can be filled in or changed |
| **patterns** | a symptom on days with and without heat, cycle, a food or more activity |
| **for the doctor** | the period in numbers, worse-than-usual periods, medications taken, procedures, questions for the doctor |
| **settings** | my symptoms, medications, language, theme, large text, cycle and activity |

## how it works

```mermaid
flowchart LR
  A[input line<br>voice, text, food photo] --> B[lexicon<br>ru and en words to symptoms,<br>food, medications, time]
  C[check-in<br>one question per screen] --> D[(entries<br>in the browser)]
  B --> D
  W[open-meteo<br>temperature only] --> D
  D --> E[today]
  D --> F[patterns]
  D --> G[summary for the doctor]
```

- **no account, no server:** entries live in the browser's `localStorage`
- **text is read on the device:** a russian and english lexicon turns free text into symptoms, food, medications, procedures and time
- **one network call:** the day's temperature from open-meteo, for the heat pattern
- **patterns are counts:** days with the symptom against days without, and a note when there are too few days to tell

## ground rules

- **not a medical app:** no diagnoses, no advice on medications
- **patterns, not causes:** the app shows what happened together and says so
- **no streaks:** a bad day is logged like any other day, and a skipped day is not a failure
- **built for numb fingers:** large touch targets, visual press feedback, a large text mode
- **plain words:** every strength answer is tied to what the day was like, never to a number

## stack

| part | tech |
|---|---|
| interface | [preact](https://preactjs.com) and [htm](https://github.com/developit/htm), plain es modules, no bundler |
| logic | vanilla javascript, a ru and en lexicon |
| data | `localStorage` on the device |
| weather | open-meteo, temperature only |
| hosting | vercel, static files, no build step |
| checks | eslint and prettier |

## run locally

files and commands are in [docs/structure.md](docs/structure.md)

---

<p align="center">
  designed and built by <a href="https://github.com/julie566">Yuliya S</a>
</p>
