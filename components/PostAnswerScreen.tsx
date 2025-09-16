
import React from 'react';
import { Confidence } from '../types';

interface PostAnswerScreenProps {
  wasCorrect: boolean;
  onConfidenceSubmit: (confidence: Confidence) => void;
}

const PostAnswerScreen: React.FC<PostAnswerScreenProps> = ({ wasCorrect, onConfidenceSubmit }) => {
  const confidenceLevels: Confidence[] = ['Low', 'Medium', 'High'];

  return (
    <div className="text-center flex flex-col items-center justify-center animate-fade-in">
      {wasCorrect ? (
        <h2 className="text-6xl font-black text-green-400">Correct!</h2>
      ) : (
        <h2 className="text-6xl font-black text-red-500">Incorrect!</h2>
      )}

      <p className="mt-8 text-2xl font-semibold text-gray-100">How confident were you in your answer?</p>
      
      <div className="mt-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full max-w-md">
        {confidenceLevels.map(level => (
          <button
            key={level}
            onClick={() => onConfidenceSubmit(level)}
            className="w-full px-8 py-4 bg-[#19376D] text-gray-100 text-xl font-bold rounded-lg border-2 border-[#576CBC]/50
                       hover:bg-[#576CBC]/50 hover:border-[#576CBC] hover:text-white
                       transition-all duration-300 transform hover:scale-105"
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PostAnswerScreen;