import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Confidence } from './types';
import { QUESTIONS } from './constants';
import IntroScreen from './components/IntroScreen';
import QuizScreen from './components/QuizScreen';
import PostAnswerScreen from './components/PostAnswerScreen';
import ResultsScreen from './components/ResultsScreen';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('loading');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [confidenceRatings, setConfidenceRatings] = useState<Confidence[]>([]);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    if (gameState === 'loading') {
      const timer = setTimeout(() => {
        setGameState('intro');
      }, 2500); // Show loading screen for 2.5 seconds
      return () => clearTimeout(timer);
    }
  }, [gameState]);

  const startGame = useCallback(() => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setConfidenceRatings([]);
    setLastAnswerCorrect(null);
    setGameState('quiz');
  }, []);

  const handleAnswer = useCallback((answerIndex: number | null) => {
    const isCorrect = answerIndex === QUESTIONS[currentQuestionIndex].correctAnswerIndex;
    if (isCorrect) {
      setScore(prevScore => prevScore + 100);
    }
    setLastAnswerCorrect(isCorrect);
    setGameState('post-answer');
  }, [currentQuestionIndex]);

  const handleConfidenceAndNext = useCallback((confidence: Confidence) => {
    setConfidenceRatings(prev => [...prev, confidence]);
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setGameState('quiz');
    } else {
      setGameState('results');
    }
  }, [currentQuestionIndex]);

  const renderGameState = () => {
    switch (gameState) {
      case 'loading':
        return <LoadingScreen />;
      case 'intro':
        return <IntroScreen onStart={startGame} />;
      case 'quiz':
        return (
          <QuizScreen
            question={QUESTIONS[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={QUESTIONS.length}
            onAnswer={handleAnswer}
          />
        );
      case 'post-answer':
        return (
          <PostAnswerScreen
            wasCorrect={!!lastAnswerCorrect}
            onConfidenceSubmit={handleConfidenceAndNext}
          />
        );
      case 'results':
        return (
          <ResultsScreen
            score={score}
            totalQuestions={QUESTIONS.length}
            confidenceRatings={confidenceRatings}
            onRestart={startGame}
          />
        );
      default:
        return <LoadingScreen />;
    }
  };

  return (
    <main className="bg-[#0B2447] text-white min-h-screen flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(87,108,188,0.15)_0%,_rgba(0,0,0,0)_60%)]"></div>
      <div className="z-10 w-full max-w-2xl mx-auto">
        {renderGameState()}
      </div>
    </main>
  );
};

export default App;