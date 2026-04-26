# Family Feud — Game Instructions

A browser-based Family Feud game you can run at home, parties, or events. No internet required after download.

---

## What's in the folder

| File | What it does |
|------|-------------|
| `index.html` | The main game board (shown on TV or shared screen) |
| `host.html` | Host controls — open this on your laptop to run the game |
| `game.js` | Game logic (do not edit) |
| `style.css` | Visual styling (do not edit) |

---

## Quick Start (Playing on one screen)

1. Double-click **`index.html`** to open the game in your browser
2. Click **START GAME**
3. Enter team names and click **LET'S PLAY!**
4. Click the **⚙ HOST** button in the top-right corner to open the host controls
5. Use the host controls to reveal answers, add strikes, and advance rounds

---

## Setting Up for a TV or Projector

This setup lets the audience see only the game board while you control everything privately on your laptop.

**What you need:** A laptop + TV or projector connected via HDMI or AirPlay

### Step 1 — Connect and extend your display
- Connect your laptop to the TV
- On a **Mac**: Go to System Settings → Displays → set the TV as an **extended display** (not mirrored)
- On **Windows**: Press `Windows + P` → choose **Extend**

### Step 2 — Put the game on the TV
- Open **`index.html`** in your browser
- Drag the browser window onto the TV screen
- Press **F11** (Windows) or the green circle button (Mac) to make it fullscreen

### Step 3 — Open host controls on your laptop
- On your laptop screen (not the TV), open **`host.html`** in a new browser window
- This is your private control panel — the audience cannot see it

> **Tip:** If the host window doesn't open automatically, your browser may be blocking pop-ups.
> Look for a pop-up blocked notification in the address bar and click **Allow**.

---

## How to Play (Game Rules)

Family Feud is a survey game where two teams compete to guess the most popular answers to survey questions.

### Each round:
1. The host reads the question aloud to both teams
2. One team plays first — they take turns guessing answers
3. Every correct answer flips a tile on the board and adds points
4. A wrong answer earns a **strike** (up to 3 strikes)
5. After **3 strikes**, the other team gets **one chance to steal** all the points
6. If the stealing team guesses correctly, they win the points — otherwise the original team wins them
7. The team with the most total points after all rounds wins

### Round 2 — Double Points
Round 2 is a **Double Points** round. Every answer revealed is worth **twice** its normal value. A "×2 DOUBLE POINTS!" banner appears at the start of the round and the game header shows a **×2** badge throughout.

### Timer
A countdown timer is visible in the top-left of the game screen. The host starts, pauses, and resets it from the **TIMER** section in the host controls. It turns red and pulses when time is running low.

---

## Fast Money (Final Round)

After the last regular round, the game enters the **Fast Money** bonus round — played by two members of the leading team.

### How it works:
1. The host clicks **FAST MONEY ►** on the Round Over screen (or **★ START FAST MONEY** in the host controls)
2. **Player 1** has **20 seconds** to answer all 5 questions — the host clicks the matching answer for each one, or **✗ NO MATCH** if nothing fits
3. The host clicks **▶ DONE — SWITCH TO PLAYER 2** (Player 2 must not have seen Player 1's answers)
4. **Player 2** has **25 seconds** to answer the same 5 questions — duplicate answers from Player 1 are blocked
5. The host clicks **★ END FAST MONEY & SCORE** when Player 2 is finished
6. If the combined score reaches **200 points**, the winning team earns a **+200 bonus** added to their score
7. The game then proceeds to the Final Scores screen

> **Tip:** Use the **▶ START** / **⏸ PAUSE** / **↺** timer buttons in the host panel to control the countdown for each player.

---

## Host Controls Guide

Open **`host.html`** in a separate window on your laptop. It has two tabs:

### ▶ GAME tab

| Section | What it does |
|---------|-------------|
| **Answers** | Shows all answers for the current round. Click **REVEAL** to flip a tile on the board. |
| **Strikes** | Click **+ STRIKE** when a team gives a wrong answer. Click **CLEAR** to reset. |
| **Timer** | Start, pause, or reset the countdown timer. Use **↺ 30s** or **↺ 60s** to set the duration. |
| **Steal Attempt** | Appears automatically after 3 strikes. Click ✓ CORRECT or ✗ WRONG based on the stealing team's guess. |
| **Teams** | Shows both team scores. Click **Switch Active Team** if the wrong team is highlighted. |
| **Score Override** | Manually correct a score if you made a mistake. Enter the correct number and click SET. |
| **Fast Money** | Appears during the Fast Money round. Shows all 5 questions with answer buttons for the current player. |
| **Game Controls** | **Award Points & End Round** ends the round and gives points to the active team. |

### ✎ QUESTIONS tab

This is where you can customise the questions (see section below).

---

## Customising Questions

1. Open **`host.html`** and click the **✎ QUESTIONS** tab
2. Click any question to expand and edit it
3. Change the question text, answer text, or point values
4. Click **+ ADD QUESTION** to create a brand-new question
5. Click **+ ADD ANSWER** inside a question to add more answers
6. Click **✕ DELETE QUESTION** to remove a question entirely
7. All changes save automatically — you'll see a **✓ SAVED** flash

> **Note:** Custom questions are saved in your browser on your computer.
> They will still be there next time you open the game on the same machine,
> but if you share the folder with someone else they will start with the
> 10 built-in default questions.

To go back to the original built-in questions at any time, click **↺ RESET TO DEFAULTS**.

> **Note:** The 5 Fast Money questions are separate from the regular round questions and are built into the game. They cannot be edited through the Questions tab.

### Tips for writing good questions
- Phrase questions as *"Name something…"* or *"Name a type of…"*
- Include 5–8 answers per question
- Sort answers from **highest to lowest points**
- Points represent how common an answer is — the most obvious answer gets the most points, rarer answers get fewer
- Points don't need to add up to any specific total

---

## Troubleshooting

**The host window won't open**
> Your browser is blocking pop-ups. Look for a notification in the address bar that says "Pop-up blocked" and click Allow, then try the HOST button again.

**No sound**
> Click anywhere on the game page first. Browsers require a click before they will play audio.

**The host window is out of sync with the game board**
> Click the **↺ SYNC** button at the bottom of the host controls window.

**The game board looks squished or too small**
> Make the browser window bigger, or zoom out with `Ctrl −` (Windows) or `Cmd −` (Mac).

**I accidentally revealed the wrong answer**
> There is no undo for reveals. Use **Score Override** in the host controls to manually adjust the team's score to correct the mistake.

**My custom questions are gone**
> Custom questions are saved in your browser. If you cleared your browser data, switched browsers, or are on a different computer, the game will reset to the built-in defaults. Re-enter your questions in the ✎ QUESTIONS tab.

**Fast Money: Player 2 can't use an answer Player 1 already got**
> This is intentional — duplicate answers are blocked automatically. Click **✗ NO MATCH** for that question if Player 2 gives the same answer, then ask them to try again.

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `F11` | Toggle fullscreen on Windows |
| `Cmd Ctrl F` | Toggle fullscreen on Mac |

---

*Works entirely offline — no internet connection needed once downloaded.*
