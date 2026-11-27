
// Evaluate duplicate letters correctly.
// Exact matches are allocated first.

export function evaluateGuess(guess, solution) {
  const result = Array(5).fill('absent');
  const remaining = solution.split('');

  // First, check for correct letters.
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
      remaining[i] = null;
    }
  }

  // Then, check for letters in the wrong position.
  for (let i = 0; i < 5; i += 1) {
    if (result[i] === 'correct') {
      continue;
    }

    const matchAt = remaining.indexOf(guess[i]);

    if (matchAt !== -1) {
      result[i] = 'present';
      remaining[matchAt] = null;
    }
  }

  return result;
}

// Get the keyboard status for each guessed letter.
export function getKeyboardStatuses(guesses, solution) {
  const priority = {
    absent: 1,
    present: 2,
    correct: 3
  };

  const statuses = {};

  guesses.forEach((guess) => {
    const evaluation = evaluateGuess(guess, solution);

    guess.split('').forEach((letter, index) => {
      const next = evaluation[index];

      if (
        !statuses[letter] ||
        priority[next] > priority[statuses[letter]]
      ) {
        statuses[letter] = next;
      }
    });
  });

  return statuses;
}
