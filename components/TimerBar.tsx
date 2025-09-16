
import React from 'react';

interface TimerBarProps {
  duration: number;
  timeLeft: number;
}

const TimerBar: React.FC<TimerBarProps> = ({ duration, timeLeft }) => {
  const percentage = (timeLeft / duration) * 100;
  
  const barColor = percentage > 50 ? 'bg-green-500' : percentage > 25 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="w-full bg-[#19376D] rounded-full h-4 overflow-hidden border-2 border-[#576CBC]/50">
      <div
        className={`h-full rounded-full ${barColor} transition-all duration-1000 linear`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

export default TimerBar;