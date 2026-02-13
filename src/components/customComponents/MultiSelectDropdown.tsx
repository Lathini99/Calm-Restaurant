// import { useState, useEffect } from 'react';
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import { Label } from '@radix-ui/react-label';

// interface MultiSelectDropdownProps {
//   label: string;
//   options: Array<{ _id: string; [key: string]: any } | string | number>;
//   selectedValues: any[]; // Array of selected values for multi-select
//   onValueChange: (value: any[]) => void; // Accept an array of selected values
//   placeholder: string;
//   displayKey?: string;
//   disabled?: boolean;
//   error?: string;
// }

// const MultiSelectDropdown = ({
//   label,
//   options,
//   selectedValues,
//   onValueChange,
//   placeholder,
//   disabled,
//   error,
//   displayKey = 'name', // Default display key
// }: MultiSelectDropdownProps) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filteredOptions, setFilteredOptions] = useState(options);

//   // Filter the options based on the search term
//   useEffect(() => {
//     if (!Array.isArray(options)) return;

//     const filtered = options.filter((option) => {
//       if (typeof option === 'object') {
//         const displayValue = option[displayKey]?.toLowerCase() || '';
//         return displayValue.includes(searchTerm.toLowerCase());
//       }
//       return option.toString().toLowerCase().includes(searchTerm.toLowerCase());
//     });

//     setFilteredOptions(filtered);
//   }, [searchTerm, options, displayKey]);

//   // Helper to display the selected values in the dropdown trigger
//   const getDisplayValue = () => {
//     if (!selectedValues || selectedValues.length === 0) return placeholder;
//     if (Array.isArray(selectedValues)) {
//       return selectedValues
//         .map((val) => (typeof val === 'object' ? val[displayKey] : val))
//         .join(', ');
//     }
//     return typeof selectedValues === 'object' ? selectedValues[displayKey] : selectedValues;
//   };

//   // Toggle the selection of items (add/remove)
//   const handleItemClick = (selectedOption: any) => {
//     let updatedValues;
//     if (typeof selectedOption === 'object' && selectedOption._id) {
//       if (selectedValues.some((val) => typeof val === 'object' && val._id === selectedOption._id)) {
//         updatedValues = selectedValues.filter(
//           (val) => typeof val !== 'object' || val._id !== selectedOption._id
//         );
//       } else {
//         updatedValues = [...selectedValues, selectedOption];
//       }
//       onValueChange(updatedValues);
//     } else {
//       // Handle the case for strings or numbers
//       if (selectedValues.includes(selectedOption)) {
//         updatedValues = selectedValues.filter((val) => val !== selectedOption);
//       } else {
//         updatedValues = [...selectedValues, selectedOption];
//       }
//       onValueChange(updatedValues);
//     }
//   };

//   // Helper to check if an option is selected
//   const isSelected = (option: any) => {
//     if (typeof option === 'object' && option._id) {
//       return selectedValues.some((val) => typeof val === 'object' && val._id === option._id);
//     }
//     return selectedValues.includes(option);
//   };

//   return (
//     <div className="flex flex-col w-full space-y-2 font-inter">
//       <Label className="font-interMedium text-[14px]">{label}</Label>

//       {disabled ? (
//         <div className="flex items-center h-12 text-sm border rounded-lg border-placeholderColor pl-7">
//           {getDisplayValue()}
//         </div>
//       ) : (
//         <Select
//           onValueChange={(value) => {
//             const selectedOption = options.find(
//               (option) => (typeof option === 'object' ? option._id : option) === value
//             );
//             handleItemClick(selectedOption); // Toggle selection
//           }}
//           disabled={disabled}
//         >
//           <SelectTrigger
//             className={`border border-placeholderColor rounded-lg h-12 pl-7 ${
//               !selectedValues.length ? 'text-black' : ''
//             }`}
//           >
//             <span className="pl-0 text-sm text-black">
//               {getDisplayValue()} {/* Display selected values as comma-separated */}
//             </span>
//           </SelectTrigger>

//           <SelectContent className="py-2 border border-solid">
//             <SelectGroup>
//               <div className="px-3 py-2">
//                 <input
//                   type="text"
//                   className="w-full px-2 py-1 text-sm border-none rounded-md focus:outline-none"
//                   placeholder="Search here..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//               </div>

//               {filteredOptions.length > 0 ? (
//                 filteredOptions.map((option, index) => (
//                   <SelectItem
//                     key={index}
//                     value={typeof option === 'object' ? option._id : option.toString()}
//                     onClick={() => handleItemClick(option)}
//                   >
//                     <input
//                       type="checkbox"
//                       checked={isSelected(option)}
//                       onChange={() => handleItemClick(option)} // Toggle selection when checkbox is clicked
//                       className="mr-2"
//                     />
//                     {typeof option === 'object' ? option[displayKey] : option.toString()}
//                   </SelectItem>
//                 ))
//               ) : (
//                 <div className="px-3 py-2 text-sm text-placeholderColor">No options found</div>
//               )}
//             </SelectGroup>
//           </SelectContent>
//         </Select>
//       )}

//       {error && <p className="text-xs text-red-500">{error}</p>}
//     </div>
//   );
// };

// export default MultiSelectDropdown;

import  { useState, useEffect,useRef } from 'react';
import { Label } from '@radix-ui/react-label';
import { TbChevronDown } from "react-icons/tb";

interface MultiSelectDropdownProps {
  label: string;
  options: Array<{ _id: string; [key: string]: any } | string | number>;
  selectedValues: any[]; // Array of selected values for multi-select
  onValueChange: (value: any[]) => void; // Accept an array of selected values
  placeholder: string;
  displayKey?: string;
  disabled?: boolean;
  error?: string;
}

const MultiSelectDropdown = ({
  label,
  options,
  selectedValues,
  onValueChange,
  placeholder,
  displayKey = 'name',
  disabled,
  error,
}: MultiSelectDropdownProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter the options based on the search term
  useEffect(() => {
    if (!Array.isArray(options)) return;

    const filtered = options.filter((option) => {
      if (typeof option === 'object') {
        const displayValue = option[displayKey]?.toLowerCase() || '';
        return displayValue.includes(searchTerm.toLowerCase());
      }
      return option.toString().toLowerCase().includes(searchTerm.toLowerCase());
    });

    setFilteredOptions(filtered);
  }, [searchTerm, options, displayKey]);

  // Handle toggling of items in and out of the selectedValues array
  const handleItemClick = (selectedOption: any) => {
    let updatedValues;

    if (typeof selectedOption === 'object' && selectedOption._id) {
      const isSelected = selectedValues.some(
        (val) => typeof val === 'object' && val._id === selectedOption._id
      );
      if (isSelected) {
        updatedValues = selectedValues.filter(
          (val) => typeof val !== 'object' || val._id !== selectedOption._id
        );
      } else {
        updatedValues = [...selectedValues, selectedOption];
      }
    } else {
      const isSelected = selectedValues.includes(selectedOption);
      if (isSelected) {
        updatedValues = selectedValues.filter((val) => val !== selectedOption);
      } else {
        updatedValues = [...selectedValues, selectedOption];
      }
    }

    onValueChange(updatedValues);
  };

  // Check if an option is selected
  const isSelected = (option: any) => {
    if (typeof option === 'object' && option._id) {
      return selectedValues.some((val) => typeof val === 'object' && val._id === option._id);
    }
    return selectedValues.includes(option);
  };

  // Display selected items in the dropdown trigger
  const getDisplayValue = () => {
    if (!selectedValues || selectedValues.length === 0) return placeholder;
    return selectedValues
      .map((val) => (typeof val === 'object' ? val[displayKey] : val))
      .join(', ');
  };

  // Handle closing the dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <div className="flex flex-col w-full space-y-2 font-inter" ref={dropdownRef}>
      <Label className="font-interMedium text-[14px]">{label}</Label>
      <div className="relative">
        {/* Dropdown Trigger */}
        <div
          className={`border border-placeholderColor rounded-lg h-12 pl-7 flex items-center text-sm justify-between cursor-pointer ${
            disabled ? 'bg-gray-200' : ''
          }`}
          onClick={() => !disabled && setIsDropdownOpen(!isDropdownOpen)}
        >
          <span className="text-sm">{getDisplayValue()}</span>
          <TbChevronDown className="w-4 h-4 mr-3 text-[#7f7f7f]" />
        </div>

        {/* Dropdown Content */}
        {isDropdownOpen && !disabled && (
          <div className="absolute left-0 right-0 z-10 mt-0 overflow-y-auto bg-white border border-solid rounded-lg max-h-60">
            <div className="px-3 py-2">
              <input
                type="text"
                className="w-full px-3 py-1 text-[12px] text-black font-sans  border-none rounded-md focus:outline-none"
                placeholder="Search here..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="p-2">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => (
                  <div
                    key={index}
                    className={`cursor-pointer px-8 py-2 text-[12px] rounded-md ${
                      isSelected(option) ? 'bg-[#f1f5f9]' : 'hover:bg-[#f1f5f9]'
                    }`}
                    onClick={() => handleItemClick(option)}
                  >
                    {typeof option === 'object' ? option[displayKey] : option.toString()}
                  </div>
                ))
              ) : (
                <div className="text-sm text-placeholderColor">No options found</div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Error message */}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};

export default MultiSelectDropdown;
