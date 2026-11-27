
import React from 'react';
import Row from './Row.jsx';

export default function GameBoard({
  pastGuesses,
  currentGuess,
  solution
}) {
  return (
    <section
      className="board"
      aria-label="Six rows of five letter tiles"
    >
      {Array.from({ length: 6 }, (_, i) => {
        const isPast = i < pastGuesses.length;

        const guess = isPast
          ? pastGuesses[i]
          : i === pastGuesses.length
            ? currentGuess
            : '';

        const evaluation = isPast
          ? awaitlessEvaluate(pastGuesses[i], solution)
          : [];

        return (
          <Row
            key={i}
            guess={guess}
            evaluation={evaluation}
            active={!isPast && i === pastGuesses.length}
          />
        );
      })}
    </section>
  );
}

// Evaluate the guessed word
function awaitlessEvaluate(guess, solution) {
  const result = Array(5).fill('absent');
  const remaining = solution.split('');

  // Check correct letters
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
      remaining[i] = null;
    }
  }

  // Check present letters
  for (let i = 0; i < 5; i++) {
    if (result[i] !== 'correct') {
      const at = remaining.indexOf(guess[i]);

      if (at !== -1) {
        result[i] = 'present';
        remaining[at] = null;
      }
    }
  }

  return result;
}
