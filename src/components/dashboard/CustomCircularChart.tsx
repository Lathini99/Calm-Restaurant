import React, { useEffect, useState } from 'react';

interface Score {
  label: string;
  value: number;
  color: string;
  radiusPercentage: number; 
}

interface CustomCircularChartProps {
  scores: Score[];
}

const CustomCircularChart: React.FC<CustomCircularChartProps> = ({ scores }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const totalScore = scores.reduce((acc, score) => acc + score.value, 0);

  // Calculate the percentage for each score
  const percentages = scores.map(score => (score.value / totalScore) * 100);

  useEffect(() => {
    setIsAnimating(true);
  }, []);

  // Track cumulative angle for each segment
  let cumulativeAngle = 0;

  return (
    <div className="relative w-[150px] h-[150px]">
      {/* Loop through each score to create a segment */}
      {scores.map((score, index) => {
        const segmentAngle = percentages[index] * 3.6; // Convert percentage to degrees
        const size = score.radiusPercentage; // The size is the radius percentage

        // Set initial state for animation
        const finalSegmentAngle = isAnimating ? segmentAngle : 0; // Only animate after the component is mounted
        const finalCumulativeAngle = isAnimating ? cumulativeAngle : 0;

        // Increment the cumulative angle for the next segment
        cumulativeAngle += segmentAngle;

        return (
          <div
            key={index}
            className="absolute rounded-full"
            style={{
              position: 'absolute',
              background: `conic-gradient(${score.color} 0deg ${finalSegmentAngle}deg, transparent ${finalSegmentAngle}deg 360deg)`,
              width: `${size}%`,
              height: `${size}%`,
              top: `${(100 - size) / 2}%`,
              left: `${(100 - size) / 2}%`,
              transform: `rotate(${finalCumulativeAngle}deg)`,
              transition: 'all 1s ease-in-out', // Add smooth transition
            }}
          ></div>
        );
      })}

      {/* Inner circle to create the doughnut effect */}
      <div className="absolute w-[80px] h-[80px] rounded-full bg-white top-[35px] left-[35px]"></div>
    </div>
  );
};

export default CustomCircularChart;
