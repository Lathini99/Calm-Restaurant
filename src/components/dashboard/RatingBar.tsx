import React, { useEffect, useState } from 'react';

interface RatingBarProps {
  label: string;
  score: number;   
  totalScore: number; 
  color: string;  
}

const RatingBar: React.FC<RatingBarProps> = ({ label, score, totalScore, color }) => {
  const [width, setWidth] = useState(0);

  // Calculate the percentage for this label based on total score
  const percentage = (score / totalScore) * 100;

  useEffect(() => {
    const timeout = setTimeout(() => {
      setWidth(percentage); // Set width based on the calculated percentage
    }, 100);
    return () => clearTimeout(timeout);
  }, [percentage]);

  return (
    <div className="flex items-center w-full">
      {/* Label with fixed width */}
      <div className="font-inter text-[10px] font-medium mr-2 flex-shrink-0" style={{ width: '80px' }}>
        {label}
      </div>

      {/* Progress bar */}
      <div className="flex-1 h-[5px] bg-gray-200 rounded dark:bg-gray-700 mr-5">
        <div
          className="h-[5px] rounded transition-all duration-1000 ease-in-out"
          style={{ width: `${width}%`, backgroundColor: color }}
        ></div>
      </div>

      {/* Percentage display */}
      <div className="font-inter text-[10px] font-medium text-right w-10">
        {percentage.toFixed(0)}
      </div>
    </div>
  );
};

export default RatingBar;
