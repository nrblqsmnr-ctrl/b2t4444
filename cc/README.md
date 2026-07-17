# CHEMRAIL ODYSSEY

**Every Journey Starts with Matter.**

ChemRail Odyssey is a colourful, beginner-friendly 2D Chemistry platform adventure for the Matriculation syllabus. Travel five railway regions, collect crystal fragments, solve Chemistry Challenges, and restore the Matter Crystals.

## Files

- `index.html` — game page, menus, game HUD, question modal, and touch controls.
- `style.css` — responsive visual design, animations, achievements, loading progress, and accessibility styles.
- `game.js` — platform movement, collision, levels, checkpoints, saving, audio, achievements, and game flow.
- `questions.js` — official Chemistry questions and reusable challenge data.
- `README.md` — this guide.

Keep all five files in the **same folder**. No backend, database, npm package, game engine, or external artwork is required.

## Learning objectives

The five routes cover:

- Classification of Matter
- Atomic Structure and subatomic particles
- Isotopes and average atomic mass
- Mole Concept, Avogadro’s Constant, molarity, and molality
- Stoichiometry, balancing equations, limiting reactants, and percentage yield

## Question types

Challenges use hands-on formats rather than multiple-choice questions:

- Fill in blanks and text input
- Sorting, matching, and drag-and-drop
- Build-an-atom particle placement
- Calculation tables and numerical answers
- Equation balancing
- Ordered calculation-process puzzles
- A final mixed Crystal Challenge

After the first incorrect answer, the game reveals a hint. After three incorrect attempts, Rail Guardian explains the full solution. Incorrect Chemistry answers never remove hearts.

## Achievements

- **First Journey** — complete Level 1
- **Atom Builder** — complete Level 2
- **Isotope Master** — complete Level 3
- **Mole Expert** — complete Level 4
- **Stoichiometry Hero** — complete Level 5
- **Crystal Collector** — collect every crystal fragment
- **Perfect Explorer** — earn three stars in every level

Achievements appear on the Level Select screen once unlocked.

## Progress saving

Progress is saved automatically in the browser using `localStorage`. It stores unlocked levels, completed routes, best stars, crystal fragments, Chemistry Scrolls, achievements, audio settings, reduced-motion preference, and the latest route. Use **Settings → Reset Progress** to clear the save on the current device.

## Open the game

1. Open this folder in File Explorer.
2. Double-click `index.html` in a modern browser.

### Using VS Code Live Server

1. Open this folder in VS Code.
2. Install the **Live Server** extension if needed.
3. Right-click `index.html` and choose **Open with Live Server**.

## Controls

### Desktop

- `A` / Left Arrow — move left
- `D` / Right Arrow — move right
- `W`, Up Arrow, or Space — jump
- `E` or Enter — interact with gates and stations
- Escape — pause

### Mobile

Use the on-screen Left, Right, Jump, and E (interact) buttons. The Pause button is at the top-left of the game.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload all five files to the repository root (the same main folder).
3. Open **Settings → Pages** in the repository.
4. Select **Deploy from a branch**, then choose the `main` branch and `/ (root)` folder.
5. Save and wait for GitHub to display the published site link.

The game uses standard HTML, CSS, and vanilla JavaScript, so GitHub Pages needs no server configuration.
