
import React from 'react';

const KEYS = [
  'QWERTYUIOP',
  'ASDFGHJKL',
  'ZXCVBNM'
];

export default function Keyboard({
  onKey,
  statuses
}) {
  return (
    <div
      className="keyboard"
      aria-label="On-screen keyboard"
    >
      {KEYS.map((line, index) => (
        <div className="key-row" key={line}>

          {/* Enter Button */}
          {index === 2 && (
            <button
              className="key wide"
              onClick={() => onKey('ENTER')}
            >
              ENTER
            </button>
          )}

          {/* Alphabet Keys */}
          {line.split('').map((letter) => (
            <button
              key={letter}
              className={`key ${statuses[letter] || ''}`}
              onClick={() => onKey(letter)}
            >
              {letter}
            </button>
          ))}

          {/* Backspace Button */}
          {index === 2 && (
            <button
              className="key wide"
              onClick={() => onKey('BACKSPACE')}
              aria-label="Backspace"
            >
              ⌫
            </button>
          )}

        </div>
      ))}
    </div>
  );
}
