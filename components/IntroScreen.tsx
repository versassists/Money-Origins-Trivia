import React from 'react';
import { useSound } from '../hooks/useSound';
import { START_SOUND_URI } from '../assets/sounds';

interface IntroScreenProps {
  onStart: () => void;
}

const IntroScreen: React.FC<IntroScreenProps> = ({ onStart }) => {
  const playStartSound = useSound(START_SOUND_URI, 0.5);

  const handleStart = () => {
    playStartSound();
    onStart();
  }

  return (
    <div className="text-center flex flex-col items-center justify-center animate-fade-in">
      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-wider text-[#576CBC]">
        Money Origins™
      </h1>
      <h2 className="mt-4 text-2xl md:text-3xl font-bold text-gray-100">
        Level 1: Test Your Money Skills!
      </h2>
      <p className="mt-4 max-w-lg text-gray-300">
        Answer questions to measure your financial knowledge and see how confident you are in your answers. Let's establish your baseline!
      </p>
      <button
        onClick={handleStart}
        className="mt-12 px-12 py-5 bg-[#F9A826] text-[#0B2447] text-2xl font-bold rounded-full uppercase tracking-widest
                   shadow-[0_0_20px_#F9A826] hover:bg-[#fcae1e] hover:shadow-[0_0_30px_#F9A826]
                   transition-all duration-300 transform hover:scale-105"
      >
        Start
      </button>
    </div>
  );
};

export default IntroScreen;