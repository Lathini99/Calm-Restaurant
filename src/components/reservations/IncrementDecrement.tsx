// import React, { useState, useEffect } from 'react';
// import { ChevronDown, ChevronUp } from 'lucide-react';
// import { UseFormRegister, UseFormSetValue } from 'react-hook-form';

// interface IncrementDecrementProps {
//   id: string;
//   min?: number;
//   max?: number;
//   step?: number;
//   register: UseFormRegister<any>;
//   setValue: UseFormSetValue<any>;
//   value?: string;
//   onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
// }

// const IncrementDecrement: React.FC<IncrementDecrementProps> = ({
//   id,
//   min = 0,
//   max = 100,
//   step = 1,
//   register,
//   setValue,
//   value: externalValue,
//   onChange,
// }) => {
//   const [value, setValueState] = useState<string>(
//     externalValue || min.toString()
//   );

//   const increment = () => {
//     if (parseFloat(value) + step <= max) {
//       const newValue = parseFloat(value) + step;
//       setValueState(newValue.toString());
//       setValue(id, newValue.toString());
//     }
//   };

//   const decrement = () => {
//     if (parseFloat(value) - step >= min) {
//       const newValue = parseFloat(value) - step;
//       setValueState(newValue.toString());
//       setValue(id, newValue.toString());
//     }
//   };

//   useEffect(() => {
//     if (externalValue !== undefined) {
//       setValueState(externalValue.toString());
//       setValue(id, externalValue.toString());
//     }
//   }, [externalValue, id, setValue]);

//   return (
//     <div className="flex flex-row h-12 mt-3 text-black border rounded-xl border-placeholderColor placeholder:text-placeholderColor">
//       <input
//         type="text"
//         value={value}
//         id={id}
//         readOnly
//         {...register(id)}
//         onChange={onChange}
//         className="flex items-start justify-start ml-3 text-black placeholder:text-placeholderColor text-start focus:outline-none"
//       />
//       <div className="flex flex-col items-end w-full">
//         <button
//           onClick={increment}
//           type="button"
//           className="px-3 text-right text-placeholderColor focus:outline-none"
//         >
//           <ChevronUp className="w-5" />
//         </button>
//         <button
//           onClick={decrement}
//           type="button"
//           className="px-3 text-right text-placeholderColor focus:outline-none"
//         >
//           <ChevronDown className="w-5" />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default IncrementDecrement;

import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { UseFormRegister, UseFormSetValue } from 'react-hook-form';

interface IncrementDecrementProps {
  id: string;
  min?: number;
  max?: number;
  step?: number;
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  value?: number;
  onChange?: (newValue: number) => void; // Adding onChange prop
}

const IncrementDecrement: React.FC<IncrementDecrementProps> = ({
  id,
  min = 0,
  max = 100,
  step = 1,
  register,
  setValue,
  value: externalValue = min, // Default to `min` if no value is provided
  onChange, // onChange callback to notify value changes
}) => {
  const [value, setValueState] = useState<number>(externalValue);

  const increment = () => {
    if (value + step <= max) {
      const newValue = value + step;
      setValueState(newValue);
      setValue(id, newValue);
      onChange?.(newValue); // Trigger onChange if provided
    }
  };

  const decrement = () => {
    if (value - step >= min) {
      const newValue = value - step;
      setValueState(newValue);
      setValue(id, newValue);
      onChange?.(newValue); // Trigger onChange if provided
    }
  };

  useEffect(() => {
    setValueState(externalValue); // Sync with external value when it changes
    setValue(id, externalValue);
  }, [externalValue, id, setValue]);

  return (
    <div className="flex flex-row h-12 mt-3 text-black border rounded-xl border-placeholderColor placeholder:text-placeholderColor">
      <input
        type="text"
        value={value} // Controlled component input value
        id={id}
        readOnly
        {...register(id)} // Hook it into react-hook-form
        className="flex items-start justify-start ml-3 text-black placeholder:text-placeholderColor text-start focus:outline-none"
      />
      <div className="flex flex-col items-end w-full">
        <button
          onClick={increment}
          type="button"
          className="px-3 text-right text-placeholderColor focus:outline-none"
        >
          <ChevronUp className="w-5" />
        </button>
        <button
          onClick={decrement}
          type="button"
          className="px-3 text-right text-placeholderColor focus:outline-none"
        >
          <ChevronDown className="w-5" />
        </button>
      </div>
    </div>
  );
};

export default IncrementDecrement;
