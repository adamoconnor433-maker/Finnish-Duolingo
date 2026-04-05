# Sisu — Finnish Learning App

> **"Finnish, finally."**
> The fastest way to start speaking real Finnish. No confusion. No paywalls. No nonsense.

---

## App Name Ideas

| Name | Meaning | Vibe |
|------|---------|------|
| **Sisu** ✓ | Finnish concept: grit, determination, inner strength | Powerful, authentic, memorable |
| Arki | Everyday life | Grounded, practical |
| Taiga | The northern boreal forest | Atmospheric, Nordic |
| Kettu | Fox | Playful, mascot-ready |
| Pohja | North / Foundation | Dual meaning, solid |

**Winner: Sisu** — It's uniquely Finnish, universally relatable, and speaks directly to the mindset of a language learner.

---

## Taglines

- **"Finnish, finally."** *(primary)*
- "The fastest way to real Finnish."
- "Finnish without the frustration."
- "Speak Finnish from day one."
- "Real Finnish. Real fast."

---

## Project Structure

```
├── App.js                          Entry point
├── app.json                        Expo config
├── package.json
├── src/
│   ├── algorithms/
│   │   └── sm2.js                  SM-2+ spaced repetition engine
│   ├── components/
│   │   ├── PhraseCard.js           Reusable phrase display card
│   │   └── WordTile.js             Sentence-building word tile
│   ├── data/
│   │   ├── phrases.js              Full phrase library (Finnish, English, phonetics)
│   │   └── scenarios.js            Scenarios, lessons, exercise configs
│   ├── navigation/
│   │   └── AppNavigator.js         Root + tab navigation
│   ├── screens/
│   │   ├── OnboardingScreen.js     3-step brand onboarding
│   │   ├── HomeScreen.js           Daily dashboard + scenario cards
│   │   ├── LessonScreen.js         Full lesson engine (5 exercise types)
│   │   ├── LessonCompleteScreen.js Win state + phrase recap
│   │   ├── ReviewScreen.js         SRS review session
│   │   └── ProfileScreen.js        Confidence map + progress stats
│   ├── store/
│   │   └── AppContext.js           Global state (Context + Reducer + AsyncStorage)
│   └── theme/
│       └── index.js                Nordic design tokens
└── landing/
    └── index.html                  Launch landing page
```

---

## Learning System Design

### Core Principles

1. **Comprehensible Input (Krashen)** — Context-first, real scenarios
2. **Spaced Repetition (SM-2+)** — Response-time-weighted, stability tracking
3. **Active Recall** — Every exercise requires retrieval, not recognition only
4. **Interleaving** — Mixed exercise types per session
5. **Desirable Difficulty** — Calibrated challenge without overwhelm

### Exercise Types

| Type | Description | Cognitive Load |
|------|-------------|---------------|
| `intro` | Phrase card with reveal | Low (exposure) |
| `listen_select` | Hear phrase, pick translation | Medium |
| `build_sentence` | Arrange word tiles | Medium-High |
| `translate_type` | Self-assessed translation | High (retrieval) |
| `match_pairs` | Finnish ↔ English matching | Medium |

### SM-2+ Algorithm Improvements

- **Response-time weighting**: fast recall → higher quality score
- **Stability multiplier**: tracks memory stability over time
- **Minimum interval floors**: prevents cards from reviewing too soon
- **Ease factor bounds**: 1.3–3.5 (prevents runaway easy/hard cards)

---

## Scenarios & Content

### Available Scenarios

1. **Greetings** (3 lessons, 9 phrases) — Unlocked by default
2. **Introductions** (2 lessons, 5 phrases) — Unlocks after Greetings
3. **At a Café** (2 lessons, 7 phrases) — Unlocks after Introductions
4. **Essential Phrases** (2 lessons, 8 phrases) — Unlocks after Greetings

### Sample Lesson: Greetings L1

| Finnish | Phonetic | English |
|---------|----------|---------|
| Hei | [hey] | Hi |
| Moi | [moy] | Hey (casual) |
| Hei hei | [hey hey] | Bye bye |
| Nähdään! | [näh-dään] | See you! |

---

## Tech Stack

- **React Native** (Expo ~50)
- **React Navigation** v6 (stack + bottom tabs)
- **AsyncStorage** for persistence
- **React Context + useReducer** for state management
- **expo-linear-gradient** for subtle visual polish

---

## Running the App

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (iOS/Android) or press `w` for web.

---

## Sustainability Model

| Model | Stability | UX Impact |
|-------|-----------|-----------|
| Optional donations (Open Collective) | Low | None |
| Education grants (EU, Finnish institutes) | Medium | None |
| Ethical sponsorships (Finnish tourism/culture) | Medium | Minimal |
| Open source community contributions | High (long-term) | None |

**Commitment**: The core learning experience will always be 100% free. No paywalls. No ads in the learning flow.

---

## Defensibility

1. **Learning data moat** — SRS data improves personalisation over time; harder to replicate than content
2. **UX superiority** — Nordic minimal design outperforms cluttered competitors on first impressions and retention
3. **Community ownership** — Open source model creates contributor investment and network effects
4. **Finnish cultural authenticity** — Deep localisation creates trust with both Finnish diaspora and learners

---

## Future Roadmap

- **AI conversation partner** — GPT-4o based Finnish conversation simulation
- **Voice-first mode** — Pronunciation scoring via Whisper API
- **Real-world simulation** — Scenario roleplay ("You walk into a Helsinki café...")
- **Community content** — User-contributed scenarios reviewed by native speakers
- **Offline mode** — Full functionality without internet connection
