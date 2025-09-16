
import React from 'react';
import { Confidence } from '../types';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  confidenceRatings: Confidence[];
  onRestart: () => void;
}

const confidenceToValue = (confidence: Confidence): number => {
  switch (confidence) {
    case 'Low': return 1;
    case 'Medium': return 2;
    case 'High': return 3;
    default: return 0;
  }
};

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, confidenceRatings, onRestart }) => {
  const correctAnswers = score / 100;
  const totalPossibleScore = totalQuestions * 100;
  
  const totalConfidenceValue = confidenceRatings.reduce((acc, rating) => acc + confidenceToValue(rating), 0);
  const averageConfidenceValue = confidenceRatings.length > 0 ? totalConfidenceValue / confidenceRatings.length : 0;
  
  let averageConfidenceLabel: string;
  if (averageConfidenceValue >= 2.5) {
    averageConfidenceLabel = "High";
  } else if (averageConfidenceValue >= 1.5) {
    averageConfidenceLabel = "Medium";
  } else if (averageConfidenceValue > 0) {
    averageConfidenceLabel = "Low";
  } else {
    averageConfidenceLabel = "N/A";
  }

  return (
    <div className="text-center flex flex-col items-center justify-center animate-fade-in p-6 bg-[#19376D]/50 rounded-xl border border-[#576CBC]/50 shadow-2xl">
      <h2 className="text-2xl font-bold text-gray-300 uppercase tracking-widest">
        Your Baseline Score
      </h2>
      <div className="my-6">
        <p className="text-7xl font-black text-[#F9A826]">{score}</p>
        <p className="text-gray-300">out of {totalPossibleScore} points</p>
      </div>

      <div className="w-full grid grid-cols-2 gap-4 text-lg">
        <div className="bg-[#0b2447]/50 p-4 rounded-lg">
          <p className="text-4xl font-bold text-white">{correctAnswers}/{totalQuestions}</p>
          <p className="text-gray-300">Correct Answers</p>
        </div>
        <div className="bg-[#0b2447]/50 p-4 rounded-lg">
          <p className="text-4xl font-bold text-white">{averageConfidenceLabel}</p>
          <p className="text-gray-300">Avg. Confidence</p>
        </div>
      </div>
      
      <button
        onClick={onRestart}
        className="mt-10 px-10 py-4 bg-[#F9A826] text-[#0B2447] text-xl font-bold rounded-full uppercase tracking-widest
                   shadow-[0_0_20px_#F9A826] hover:bg-[#fcae1e] hover:shadow-[0_0_30px_#F9A826]
                   transition-all duration-300 transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};

export default ResultsScreen;