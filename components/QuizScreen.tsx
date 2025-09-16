
import React, { useState, useEffect, useCallback } from 'react';
import { Question } from '../types';
import { QUESTION_TIME_LIMIT_S } from '../constants';
import TimerBar from './TimerBar';
import { useSound } from '../hooks/useSound';
import { CORRECT_ANSWER_SOUND_URI, INCORRECT_ANSWER_SOUND_URI, TIME_UP_SOUND_URI } from '../assets/sounds';

interface QuizScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answerIndex: number | null) => void;
}

const optionPrefixes = ['A', 'B', 'C', 'D'];

const QuizScreen: React.FC<QuizScreenProps> = ({ question, questionNumber, totalQuestions, onAnswer }) => {
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_LIMIT_S);
  const [isAnswered, setIsAnswered] = useState(false);

  const playCorrectSound = useSound(CORRECT_ANSWER_SOUND_URI, 0.5);
  const playIncorrectSound = useSound(INCORRECT_ANSWER_SOUND_URI, 0.5);
  const playTimeUpSound = useSound(TIME_UP_SOUND_URI, 0.5);

  const handleSelectAnswer = useCallback((index: number) => {
    if (isAnswered) return;

    const isCorrect = index === question.correctAnswerIndex;
    if (isCorrect) {
      playCorrectSound();
    } else {
      playIncorrectSound();
    }

    setIsAnswered(true);
    setSelectedAnswerIndex(index);
    setTimeout(() => onAnswer(index), 1200);
  }, [isAnswered, onAnswer, question.correctAnswerIndex, playCorrectSound, playIncorrectSound]);
  
  useEffect(() => {
    if (isAnswered) return;
    if (timeLeft === 0) {
      playTimeUpSound();
      setIsAnswered(true);
      setTimeout(() => onAnswer(null), 1200);
      return;
    }
    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, isAnswered, onAnswer, playTimeUpSound]);

  const getButtonClass = (index: number) => {
    if (!isAnswered) {
      return 'bg-[#19376D] border-[#576CBC]/50 hover:bg-[#576CBC]/50 hover:border-[#576CBC]';
    }
    if (index === question.correctAnswerIndex) {
      return 'bg-green-500 border-green-400 animate-pulse';
    }
    if (index === selectedAnswerIndex) {
      return 'bg-red-500 border-red-400';
    }
    return 'bg-[#19376D] border-[#576CBC]/50 opacity-50';
  };

  return (
    <div className="w-full flex flex-col animate-fade-in-up">
      <div className="mb-4">
        <div className="flex justify-between items-center text-gray-300 mb-2">
          <span>Question {questionNumber}/{totalQuestions}</span>
        </div>
        <TimerBar duration={QUESTION_TIME_LIMIT_S} timeLeft={timeLeft} />
      </div>

      <div className="bg-[#19376D]/50 p-6 rounded-lg border border-[#576CBC]/50 shadow-xl">
        <h2 className="text-2xl md:text-3xl font-bold leading-tight text-white">{question.question}</h2>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelectAnswer(index)}
            disabled={isAnswered}
            className={`p-4 rounded-lg border-2 text-left transition-all duration-300 text-lg font-semibold w-full
                        flex items-center space-x-4
                        ${getButtonClass(index)}
                        ${selectedAnswerIndex === index && !isAnswered ? 'bg-[#576CBC]/30 border-[#576CBC]' : ''}`}
          >
            <span className="flex-shrink-0 font-black text-[#F9A826]">{optionPrefixes[index]}</span>
            <span>{option}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizScreen;
