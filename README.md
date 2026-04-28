# WordReveal

A dynamic, domain-based word-guessing game built with React and Vite. Guess letters to reveal hidden words across 12 themed categories with three difficulty levels and progressive challenges.

## Features

🎮 **12 Themed Domains**
- Pop Culture (movies, TV shows, cartoons, Disney)
- Geography (countries, cities, landmarks, US states)
- General Knowledge (animals, food, fruits, colors)
- Specific Themes (sports, technology, music)

📊 **3 Difficulty Levels**
- **Level 1**: Easiest – generous hints, forgiving guess limit
- **Level 2**: Medium – moderate hints, standard guess limit
- **Level 3**: Hard – minimal hints, challenging guess limit

🏆 **Level Progression System**
- Win 7 rounds on Level 1 → unlock Level 2
- Win 7 rounds on Level 2 → unlock Level 3
- Level 3 offers indefinite gameplay

🎯 **Smart Scoring**
- Points awarded based on guess efficiency
- Bonus scores for fewer wrong guesses
- Real-time efficiency rating (Perfect, Excellent, Good, Fair, Poor)

📱 **Mobile-Friendly**
- Touch keyboard for letter selection
- Swipe-back gesture (right swipe on left edge) for navigation
- Responsive design for all devices

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/rishi-dasari/word-reveal.git
cd word-reveal

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

The app will open at `http://localhost:5173` (or similar). Changes are hot-reloaded automatically.

### Build

```bash
# Create an optimized production build
npm run build

# Preview the production build locally
npm run preview
```

## How to Play

1. **Pick a Domain** - Choose from 12 themed categories
2. **Select Difficulty** - Pick your challenge level (only on your first game)
3. **Guess Letters** - Click letter buttons or use your keyboard to guess
4. **Reveal Words** - Every correct guess reveals matching letters
5. **Earn Points** - Score bonus points based on guessing efficiency
6. **Level Up** - Win 7 games on lower levels to advance to harder difficulties

**Game Rules:**
- You have 7 incorrect guesses before losing
- Hints are provided; their generosity depends on difficulty level
- Correct guesses reveal all matching letters at once
- New games stay in the same domain/level until you go home

## Project Structure

```
src/
├── components/          # React components for UI
│   ├── DomainPicker.jsx       # Domain selection screen
│   ├── LevelPicker.jsx        # Difficulty level picker
│   ├── WordDisplay.jsx        # Shows masked/revealed word
│   ├── GuessInput.jsx         # Input controls
│   ├── LetterKeyboard.jsx     # Interactive letter buttons
│   ├── GuessTracker.jsx       # Tracks wrong guesses
│   ├── HintBanner.jsx         # Shows category hints
│   ├── ResultBanner.jsx       # Win/loss screen
│   └── LevelUpScreen.jsx      # Level progression screen
├── hooks/
│   └── useGame.js             # Central game logic & state
├── utils/
│   └── scoring.js             # Scoring calculations
├── data/
│   └── wordBank.js            # 12 domains × 100+ words each
├── App.jsx                    # Root component & navigation
├── main.jsx                   # Entry point
└── index.css                  # Global styles
```

## Technologies

- **React** - UI framework
- **Vite** - Fast build tool & dev server
- **JavaScript** - Core logic

## Deployment

The project is configured for Vercel deployment with `vercel.json`. To deploy:

```bash
npm run build
vercel deploy
```

## License

This project is open source and available under the MIT License.

## Author

Created by [Rishi Dasari](https://github.com/rishi-dasari)
