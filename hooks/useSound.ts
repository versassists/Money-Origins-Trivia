import { useMemo, useCallback } from 'react';

// Fix: The useSound hook was incomplete, causing it to implicitly return `void` and leading to a "not callable" error in IntroScreen.tsx.
// The implementation has been completed to correctly return a function that plays the specified sound.
export const useSound = (soundSrc: string, volume: number = 1.0) => {
  const audio = useMemo(() => {
    const instance = new Audio(soundSrc);
    instance.volume = volume;
    return instance;
  }, [soundSrc, volume]);

  const play = useCallback(() => {
    audio.currentTime = 0;
    audio.play().catch(e => console.error("Failed to play sound:", e));
  }, [audio]);

  return play;
};
