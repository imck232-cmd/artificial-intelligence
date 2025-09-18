import React from 'react';
import { useState } from 'react';
import type { Letter } from '../types';
import CloseIcon from './icons/CloseIcon';
import SoundIcon from './icons/SoundIcon';

interface LetterDetailModalProps {
  letter: Letter;
  onClose: () => void;
}

type ActiveTab = 'forms' | 'sounds' | 'words';

const LetterDetailModal: React.FC<LetterDetailModalProps> = ({ letter, onClose }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('forms');

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      // Cancel any previous speech to avoid overlaps
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA'; // Set language to Arabic (Saudi Arabia)
      utterance.rate = 0.8; // Slightly slower for clarity
      window.speechSynthesis.speak(utterance);
    } else {
      alert('عذراً, متصفحك لا يدعم خاصية النطق الصوتي.');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'forms':
        return (
          <div>
            <h3 className="text-2xl font-bold mb-4 text-teal-700">أشكال الحرف</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {Object.entries(letter.forms).map(([form, char]) => (
                <div key={form} className="bg-slate-100 p-4 rounded-lg shadow-sm">
                  <p className="text-4xl font-bold text-teal-600 h-16 flex items-center justify-center">{char}</p>
                  <p className="text-sm font-medium text-slate-500 mt-2">{form === 'isolated' ? 'منفصل' : form === 'initial' ? 'أول الكلمة' : form === 'medial' ? 'وسط الكلمة' : 'آخر الكلمة'}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'sounds':
        return (
          <div>
            <h3 className="text-2xl font-bold mb-4 text-teal-700">أصوات الحرف</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-blue-100 text-blue-800 p-6 rounded-lg shadow-sm">
                <p className="text-6xl font-extrabold">{letter.sounds.fatha}</p>
                <p className="text-lg font-semibold mt-2">فتحة</p>
              </div>
              <div className="bg-green-100 text-green-800 p-6 rounded-lg shadow-sm">
                <p className="text-6xl font-extrabold">{letter.sounds.damma}</p>
                <p className="text-lg font-semibold mt-2">ضمة</p>
              </div>
              <div className="bg-red-100 text-red-800 p-6 rounded-lg shadow-sm">
                <p className="text-6xl font-extrabold">{letter.sounds.kasra}</p>
                <p className="text-lg font-semibold mt-2">كسرة</p>
              </div>
            </div>
          </div>
        );
      case 'words':
        return (
          <div>
            <h3 className="text-2xl font-bold mb-4 text-teal-700">كلمات فيها الحرف</h3>
            <div className="space-y-4">
              {/* Fix: TypeScript infers `data` as `unknown` from `Object.entries`. Cast to the correct type to access properties. */}
              {Object.entries(letter.words).map(([position, data]) => {
                const wordData = data as { word: string; meaning: string };
                return (
                  <div key={position} className="bg-slate-100 p-4 rounded-lg flex items-center justify-between shadow-sm">
                    <div>
                      <p className="text-3xl font-bold text-teal-600">{wordData.word}</p>
                      <p className="text-slate-500">{wordData.meaning}</p>
                    </div>
                    <button
                      onClick={() => handleSpeak(wordData.word)}
                      className="p-3 bg-white rounded-full shadow-md hover:bg-teal-100 transition-all duration-200 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-400"
                      aria-label={`انطق كلمة ${wordData.word}`}
                    >
                      <SoundIcon />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const TabButton = ({ tab, label }: { tab: ActiveTab; label: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`px-4 py-2 text-lg font-semibold rounded-t-lg transition-colors duration-200 ${
        activeTab === tab ? 'bg-white text-teal-600' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center p-4 z-50 animate-fade-in" onClick={onClose}>
      <div className="bg-amber-50 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <header className="flex items-center justify-between p-4 bg-white rounded-t-2xl border-b-2 border-slate-200">
          <div className="flex items-baseline gap-4">
            <h2 className="text-6xl font-extrabold text-teal-700">{letter.char}</h2>
            <p className="text-3xl font-bold text-slate-600">{letter.name}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-100">
            <CloseIcon />
          </button>
        </header>

        <nav className="flex flex-wrap border-b-2 border-slate-200 bg-slate-50 px-4 pt-2 gap-1">
          <TabButton tab="forms" label="الأشكال" />
          <TabButton tab="sounds" label="الأصوات" />
          <TabButton tab="words" label="كلمات" />
        </nav>
        
        <main className="p-6 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }

        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default LetterDetailModal;