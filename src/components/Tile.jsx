
import React from 'react';

export default function Tile({
  letter = '',
  status = '',
  active = false
}) {
  const className = [
    'tile',
    status,
    active && letter ? 'filled' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={className}
      aria-label={
        letter
          ? `${letter} ${status}`
          : 'empty tile'
      }
    >
      {letter}
    </div>
  );
}
