import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="text-center animate-scale-in">
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-wider text-[#576CBC]">
          Money Origins™
        </h1>
        <p className="mt-4 text-xl text-gray-300 animate-fade-in [animation-delay:0.8s]">
          Getting the quiz ready...
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;