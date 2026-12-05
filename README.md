# MorseKode

An interactive Morse code tree visualizer and decoder built with React and Vite. Tap or hold the **Spacebar** to navigate the Morse code decision tree in real time, watch the corresponding letter light up on the board, and build text in the output panel.

## Preview

![MorseKode App Screenshot](./public/images/image.png)

## Features

- **Visual Morse Code Tree:** 8×8 interactive grid (`A`–`Z` + `START`) with dot (circle) and dash (bar) indicator bulbs that highlight your current position in the tree.
- **Spacebar Input Timing:**
  - **Dot (`.`):** Press and release `Space` in under `200 ms`.
  - **Dash (`_`):** Hold `Space` for `200 ms` or longer before releasing.
  - **Auto-Commit:** After `1000 ms` (`1s`) of inactivity, the active letter is appended to the output and the board resets to `START`.
- **Live Input Indicator:** Bottom display bar shows active key-press state via a bulb alongside the latest symbol (`.`, `_`, or `#` when idle).
- **Output Panel:** Read-only text area displaying decoded characters with a **CLEAR** button to reset the output.

## How to Use

1. Start the app and keep the browser window focused.
2. Press **Spacebar** (`< 200 ms` for `.`, `>= 200 ms` for `_`) to step from `START` to any letter (`A`–`Z`).
   - Example: short press (`.`) → `E`, followed by long press (`_`) → `A`.
3. Pause for **1 second** after your final press for that letter to commit it to the **OUTPUT** box.
4. Click **CLEAR** at any time to empty the output box.

## Tech Stack

- **React** (`^19.3.1`)
- **Vite** (`^8.4.0`)
- **CSS Modules** for component-scoped styling
- **ESLint** (`^10.15.0`)

## Project Structure

```text
├── public/
│   ├── images/
│   │   └── image.png
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── base/          # Morse code tree grid (base.jsx, base.module.css)
│   │   ├── bulb/          # Dot/dash indicator bulb (bulb.jsx, bulb.module.css)
│   │   ├── display/       # Live press & symbol indicator (display.jsx, display.module.css)
│   │   └── output/        # Decoded text area & CLEAR button (output.jsx, output.module.css)
│   ├── App.jsx            # Spacebar listener, timing logic, and Morse transitions
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (with `npm`)

### Installation & Local Development

```bash
git clone https://github.com/KanavGarg11/Morse-Code-Guide.git
cd Morse-Code-Guide
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |
