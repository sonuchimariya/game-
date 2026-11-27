
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';

import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import GameModal from './components/GameModal.jsx';

import { WORDS } from './words.js';
import { getKeyboardStatuses } from './gameLogic.js';

// Select a random five-letter word.
const chooseWord = () =>
  WORDS[Math.floor(Math.random() * WORDS.length)];

export default function App() {

  // Game States
  const [solutionWord, setSolutionWord] = useState(chooseWord);
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [message, setMessage] = useState('');

  // Get keyboard letter statuses.
  const keyboardStatuses = useMemo(
    () => getKeyboardStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord]
  );

  // Handle keyboard input.
  const handleKey = useCallback((key) => {

    if (gameStatus !== 'IN_PROGRESS') {
      return;
    }

    setMessage('');

    // Handle Backspace.
    if (
      key === 'BACKSPACE' ||
      key === 'BACK' ||
      key === 'DELETE'
    ) {
      setCurrentGuess((guess) => guess.slice(0, -1));
      return;
    }

    // Handle Enter.
    if (key === 'ENTER') {

      if (currentGuess.length !== 5) {
        setMessage('Enter a 5-letter word.');
        return;
      }

      const nextGuesses = [
        ...pastGuesses,
        currentGuess
      ];

      setPastGuesses(nextGuesses);
      setCurrentGuess('');

      // Check win or lose condition.
      if (currentGuess === solutionWord) {
        setGameStatus('WON');
      } else if (nextGuesses.length === 6) {
        setGameStatus('LOST');
      }

      return;
    }

    // Handle alphabet letters.
    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((guess) => guess + key);
    }

  }, [
    currentGuess,
    gameStatus,
    pastGuesses,
    solutionWord
  ]);

  // Handle physical keyboard events.
  useEffect(() => {

    const onKeyDown = (event) => {

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (event.key === 'Enter') {
        event.preventDefault();
        handleKey('ENTER');
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        handleKey('BACKSPACE');
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };

  }, [handleKey]);

  // Restart the game.
  const restart = () => {

    let next = chooseWord();

    if (WORDS.length > 1) {
      while (next === solutionWord) {
        next = chooseWord();
      }
    }

    setSolutionWord(next);
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setMessage('');
  };

  // Main Application UI.
  return (
    <main className="app-shell">

      {/* Header */}
      <header className="header">
        <div className="header-spacer" />

        <h1>WORDLE</h1>

        <button
          className="help"
          onClick={() =>
            setMessage(
              'Guess the hidden 5-letter word in six tries. Green = correct place; yellow = wrong place; gray = not in the word.'
            )
          }
          aria-label="How to play"
        >
          ?
        </button>
      </header>

      <div className="rule" />

      {/* Subtitle */}
      <p className="subtitle">
        Guess the word in 6 tries.
      </p>

      {/* Game Board */}
      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solution={solutionWord}
      />

      {/* Game Message */}
      <div
        className="message"
        aria-live="polite"
      >
        {message}
      </div>

      {/* Keyboard */}
      <Keyboard
        onKey={handleKey}
        statuses={keyboardStatuses}
      />

      {/* Footer */}
      <footer>
        React Wordle Clone · Use your keyboard or tap the keys
      </footer>

      {/* Result Modal */}
      <GameModal
        status={gameStatus}
        solution={solutionWord}
        onRestart={restart}
      />

    </main>
  );
}
