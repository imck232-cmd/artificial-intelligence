
import React from 'react';
import type { Letter } from '../types';

interface LetterButtonProps {
  letter: Letter;
  onClick: () => void;
}

const LetterButton: React.FC<LetterButtonProps> = ({ letter, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="aspect-square flex items-center justify-center bg-white rounded-xl shadow-md border-2 border-transparent hover:border-teal-400 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-teal-300 focus:ring-opacity-75"
    >
      <span className="text-4xl md:text-5xl font-bold text-teal-700">{letter.char}</span>
    </button>
  );
};

export default LetterButton;
