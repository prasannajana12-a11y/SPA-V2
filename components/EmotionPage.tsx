import React from 'react';

export interface Emotion {
  label: string;
  emoji: string;
  description: string;
}

interface EmotionPageProps {
  emotion: Emotion;
  onBack: () => void;
}

const EmotionPage: React.FC<EmotionPageProps> = ({ emotion, onBack }) => {
  return (
    <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center p-4 font-sans text-center text-white animate-fade-in">
      <div className="bg-black/20 backdrop-blur-sm p-8 sm:p-12 rounded-3xl border border-purple-500/20 shadow-2xl shadow-purple-500/20 flex flex-col items-center">
        <div className="text-9xl mb-8">{emotion.emoji}</div>
        <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
          {emotion.label}
        </h2>
        <div className="w-full max-w-lg min-h-[60px] flex items-center justify-center">
          <p className="text-gray-300 text-lg leading-relaxed">
            {emotion.description}
          </p>
        </div>
        <button
          onClick={onBack}
          className="mt-12 bg-gray-800 text-white font-semibold py-3 px-8 rounded-full shadow-md transform transition-all duration-300 hover:bg-gray-700 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-75"
        >
          &larr; Go Back
        </button>
      </div>
    </div>
  );
};

export default EmotionPage;