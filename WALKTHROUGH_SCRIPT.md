# 3–5 minute operational walkthrough script

Record your desktop while the app is running in the browser. Keep the browser and the project terminal visible when useful.

**0:00–0:30 — Introduction**
- Show the running Wordle clone.
- Explain that the board has six rows and five tiles in each row.

**0:30–1:15 — Physical keyboard**
- Type five letters using the physical keyboard.
- Show that the active row fills and that a sixth letter is ignored.
- Press Backspace and show that the last letter is removed.

**1:15–1:45 — Enter validation**
- Type fewer than five letters and press Enter.
- Show the “Enter a 5-letter word” message.

**1:45–2:30 — Submit and color feedback**
- Submit a five-letter guess.
- Point out green, yellow, and gray tile feedback.
- Show that the on-screen keyboard receives the same letter-status colors.

**2:30–3:00 — Virtual keyboard**
- Click virtual letter keys to build another guess.
- Demonstrate virtual Backspace and Enter.

**3:00–4:00 — Game completion**
- For a win demonstration, use the answer visible in `src/words.js` only if you temporarily set a known answer for recording, then restore random selection.
- For a loss demonstration, submit six incorrect five-letter guesses.
- Show that the modal reveals the answer and that Play again resets the game.

**4:00–4:30 — Source structure**
- Briefly show `src/App.jsx`, `src/gameLogic.js`, and the component folder.
- End by showing the project title and public GitHub repository page.

Do not claim a test passed unless you demonstrate it. If recording both win and loss takes longer, keep the final video between 3 and 5 minutes by editing pauses.
