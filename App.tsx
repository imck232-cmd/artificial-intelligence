
import React from 'react';
import { useState } from 'react';
import type { Letter } from './types';
import { ARABIC_ALPHABET } from './constants';
import AlphabetGrid from './components/AlphabetGrid';
import LetterDetailModal from './components/LetterDetailModal';

function App() {
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);

  const handleSelectLetter = (letter: Letter) => {
    setSelectedLetter(letter);
  };

  const handleCloseModal = () => {
    setSelectedLetter(null);
  };

  return (
    <div className="min-h-screen bg-amber-50 text-slate-800 p-4 sm:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-teal-600">مكتشف الحروف العربية</h1>
        <p className="text-lg sm:text-xl text-slate-600 mt-2">انقر على حرف لتعلم المزيد عنه!</p>
      </header>
      <main>
        <AlphabetGrid letters={ARABIC_ALPHABET} onSelectLetter={handleSelectLetter} />
      </main>
      {selectedLetter && (
        <LetterDetailModal letter={selectedLetter} onClose={handleCloseModal} />
      )}
      <footer className="text-center mt-12 text-slate-500">
        <p>صنع بحب لتعليم اللغة العربية</p>
      </footer>
    </div>
  );
}

export default App;
