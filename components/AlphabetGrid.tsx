
import React from 'react';
import type { Letter } from '../types';
import LetterButton from './LetterButton';

interface AlphabetGridProps {
  letters: Letter[];
  onSelectLetter: (letter: Letter) => void;
}

const AlphabetGrid: React.FC<AlphabetGridProps> = ({ letters, onSelectLetter }) => {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-3 sm:gap-4 max-w-4xl mx-auto">
      {letters.map((letter) => (
        <LetterButton key={letter.id} letter={letter} onClick={() => onSelectLetter(letter)} />
      ))}
    </div>
  );
};

export default AlphabetGrid;
