
import React from 'react';

interface EmotionButtonProps {
  emotion: string;
  onClick: (emotion: string) => void;
}

const EmotionButton: React.FC<EmotionButtonProps> = ({ emotion, onClick }) => {
  return (
    <button
      onClick={() => onClick(emotion)}
      className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold py-3 px-7 rounded-full shadow-lg shadow-purple-900/40 transform transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-purple-700/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
    >
      {emotion}
    </button>
  );
};

export default EmotionButton;
