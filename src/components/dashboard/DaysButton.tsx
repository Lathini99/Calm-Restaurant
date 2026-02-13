// import React, { useState } from 'react';

// interface ButtonGroupProps {
//   labels: string[];
//   bgColor: string;
//   hoverColor: string;
//   borderColor: string;
// }

// const ButtonGroup: React.FC<ButtonGroupProps> = ({ labels, bgColor, hoverColor, borderColor }) => {
//   // State to store the index of the clicked label
//   const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

//   // Handle click event to set the selected index
//   const handleClick = (index: number) => {
//     setSelectedIndex(index);
//   };

//   return (
//     <div className={`flex p-1 items-center border-[#FFDFE5] rounded ${bgColor}`}>
//       {labels.map((label, index) => (
//         <div
//           key={index}
//           className={`border ${borderColor} rounded py-2 px-5 cursor-pointer text-[10px] font-inter
//             ${selectedIndex === index ? 'bg-white' : bgColor} 
//             hover:${hoverColor}`}
//           onClick={() => handleClick(index)}
//         >
//           {label}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default ButtonGroup;




import React, { useState, useEffect } from 'react';

interface ButtonGroupProps {
  labels: string[];
  bgColor: string;
  hoverColor: string;
  borderColor: string;
}

const ButtonGroup: React.FC<ButtonGroupProps> = ({ labels, bgColor, hoverColor, borderColor }) => {

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const todayIndex = labels.indexOf("Today");
    if (todayIndex !== -1) {
      setSelectedIndex(todayIndex);
    }
  }, [labels]);


  const handleClick = (index: number) => {
    setSelectedIndex(index);
  };

  return (
    <div className={`flex p-1 items-center border-[#FFDFE5] rounded ${bgColor}`}>
      {labels.map((label, index) => (
        <div
          key={index}
          className={`border ${borderColor} rounded py-2 px-5 cursor-pointer text-[10px] font-inter
            ${selectedIndex === index ? 'bg-white' : bgColor} 
            hover:${hoverColor}`}
          onClick={() => handleClick(index)}
        >
          {label}
        </div>
      ))}
    </div>
  );
};

export default ButtonGroup;
