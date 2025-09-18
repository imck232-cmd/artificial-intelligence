import React from 'react';
import { useState, useRef, useEffect } from 'react';
import ReplayIcon from './icons/ReplayIcon';

interface LetterDrawingAnimationProps {
  paths: string[];
}

const LetterDrawingAnimation: React.FC<LetterDrawingAnimationProps> = ({ paths }) => {
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [lengths, setLengths] = useState<number[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    // Reset refs array for new paths
    pathRefs.current = pathRefs.current.slice(0, paths.length);
    
    // Calculate path lengths once the refs are set
    const newLengths = pathRefs.current.map(p => (p ? p.getTotalLength() : 0));
    setLengths(newLengths);

    // Defer the start of the animation to allow for state update and rendering
    const timer = setTimeout(() => setIsDrawing(true), 100);

    return () => clearTimeout(timer);
  }, [paths]); // Rerun when the letter (and its paths) changes

  const handleReplay = () => {
    setIsDrawing(false);
    // Use a short timeout to allow the state to reset before starting the animation again
    setTimeout(() => {
      setIsDrawing(true);
    }, 50);
  };
  
  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 100 100" className="w-full h-auto aspect-square">
        {/* Guide paths */}
        <g stroke="#cbd5e1" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {paths.map((d, i) => (
            <path key={`guide-${i}`} d={d} />
          ))}
        </g>
        {/* Animated paths */}
        <g stroke="#0d9488" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {paths.map((d, i) => (
            <path
              key={`draw-${i}`}
              // Fix: Ref callbacks should not return a value. Using a block statement to ensure a void return.
              ref={el => { pathRefs.current[i] = el; }}
              d={d}
              strokeDasharray={lengths[i]}
              strokeDashoffset={isDrawing ? 0 : lengths[i]}
              style={{
                transition: `stroke-dashoffset 0.8s ease-in-out ${i * 0.5}s` // Staggered animation
              }}
            />
          ))}
        </g>
      </svg>
      <button 
        onClick={handleReplay}
        className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:bg-teal-100 transition-all duration-200 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-400"
        aria-label="إعادة رسم الحرف"
      >
        <ReplayIcon />
        <span className="font-semibold text-teal-700">إعادة</span>
      </button>
    </div>
  );
};

export default LetterDrawingAnimation;
