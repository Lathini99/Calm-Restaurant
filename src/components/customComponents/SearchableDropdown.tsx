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

// interface SearchableDropdownProps {
//   label: string;
//   options: Array<{ _id: string;[key: string]: any } | string | number>;
//   selectedValue: any;
//   onValueChange: (value: string | number | object | any) => void;
//   placeholder: string;
//   displayKey?: string;
//   disabled?: boolean;
//   error?: string;
// }

// const SearchableDropdown = ({
//   label,
//   options,
//   selectedValue,
//   onValueChange,
//   placeholder,
//   disabled,
//   error,
//   displayKey = 'categoryName',
// }: SearchableDropdownProps) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filteredOptions, setFilteredOptions] = useState(options);

//   useEffect(() => {
//     if (!Array.isArray(options)) return;

//     const filtered = options.filter((option) => {
//       if (typeof option === 'object') {
//         const displayValue = option[displayKey]?.toLowerCase() || '';
//         const roleName = option.roleName?.toLowerCase() || '';
//         return displayValue.includes(searchTerm.toLowerCase()) || roleName.includes(searchTerm.toLowerCase());
//       }

//       return option.toString().toLowerCase().includes(searchTerm.toLowerCase());
//     });

//     setFilteredOptions(filtered);

//   }, [searchTerm, options, displayKey]);



//   // Helper to display selected value in the dropdown
//   const getDisplayValue = () => {
//     if (!selectedValue) return '';
//     if (typeof selectedValue === 'object') {
//       return selectedValue[displayKey] || placeholder;
//     }
//     return selectedValue.toString();
//   };


//   return (
//     <div className="flex flex-col w-full space-y-2 font-inter">
//       <Label className="font-interMedium text-[14px]">{label}</Label>

//       {disabled ? (
//         // Show the selected value in view mode
//         <div className="flex items-center h-12 text-xs border rounded-lg border-placeholderColor pl-7">
//           {getDisplayValue()}
//         </div>
//       ) : (
//         <Select
//           onValueChange={(value) => {
//             const selectedOption = options.find(
//               (option) => (typeof option === 'object' ? option._id : option) === value
//             );
//             onValueChange(selectedOption);
//           }}
//           disabled={disabled}
//           value={typeof selectedValue === 'object' ? selectedValue._id : selectedValue} // Ensure correct value is passed
//         >
//           <SelectTrigger className="h-12 border rounded-lg border-placeholderColor pl-7">
//             <SelectValue
//               className={`text-xs pl-7 ${selectedValue ? 'text-black' : 'text-placeholderColor'}`}
//               placeholder={getDisplayValue() || placeholder}
//             />
//           </SelectTrigger>
//           <SelectContent className="py-2 border border-solid">
//             <SelectGroup>
//               <div className="px-3 py-2">
//                 <input
//                   type="text"
//                   className="w-full px-2 py-1 text-xs border-none rounded-md focus:outline-none"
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
//                   >
//                     {typeof option === 'object' ? option[displayKey] || option.roleName : option.toString()}
//                   </SelectItem>
//                 ))
//               ) : (
//                 <div className="px-3 py-2 text-xs text-placeholderColor">No options found</div>
//               )}
//             </SelectGroup>
//           </SelectContent>
//         </Select>
//       )}

//       {error && <p className="text-xs text-red-500">{error}</p>}
//     </div>
//   );
// };

// export default SearchableDropdown;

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

// interface SearchableDropdownProps {
//   label: string;
//   options: Array<{ _id: string; [key: string]: any } | string | number>;
//   selectedValue: any;
//   onValueChange: (value: string | number | object | any) => void;
//   placeholder: string;
//   displayKey?: string;
//   disabled?: boolean;
//   error?: string;
// }

// const SearchableDropdown = ({
//   label,
//   options,
//   selectedValue,
//   onValueChange,
//   placeholder,
//   disabled,
//   error,
//   displayKey = 'categoryName',
// }: SearchableDropdownProps) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filteredOptions, setFilteredOptions] = useState(options);

//   useEffect(() => {
//     if (!Array.isArray(options)) return;

//     const filtered = options.filter((option) => {
//       if (typeof option === 'object') {
//         const displayValue = option[displayKey]?.toLowerCase() || '';
//         const roleName = option.roleName?.toLowerCase() || '';
//         return displayValue.includes(searchTerm.toLowerCase()) || roleName.includes(searchTerm.toLowerCase());
//       }

//       return option.toString().toLowerCase().includes(searchTerm.toLowerCase());
//     });

//     setFilteredOptions(filtered);

//   }, [searchTerm, options, displayKey]);

//   // Helper to display selected value in the dropdown
//   const getDisplayValue = () => {
//     if (!selectedValue) return '';
//     if (typeof selectedValue === 'object') {
//       return selectedValue[displayKey] || placeholder;
//     }
//     return selectedValue.toString();
//   };

//   return (
//     <div className="flex flex-col w-full space-y-2 font-inter">
//       <Label className="font-interMedium text-[14px]">{label}</Label>

//       {disabled ? (
//         // Show the selected value in view mode
//         <div className="flex items-center h-12 text-sm border rounded-lg border-placeholderColor pl-7">
//           {getDisplayValue()}
//         </div>
//       ) : (
//         <Select
//           onValueChange={(value) => {
//             const selectedOption = options.find(
//               (option) => (typeof option === 'object' ? option._id : option) === value
//             );
//             onValueChange(selectedOption);
//           }}
//           disabled={disabled}
//           value={typeof selectedValue === 'object' ? selectedValue._id : selectedValue} // Ensure correct value is passed
//         >
//           <SelectTrigger className={`border border-placeholderColor rounded-lg h-12 pl-7 ${!selectedValue ? 'text-placeholderColor' : ''}`}>
//             {selectedValue ? (
//               <span className="pl-0 text-sm text-black">
//                 {typeof selectedValue === 'object' ? selectedValue[displayKey] : selectedValue}
//               </span>
//             ) : (
//               <span className="pl-0 text-sm text-placeholderColor ">
//                 {placeholder}
//               </span>
//             )}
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
//                   >
//                     {typeof option === 'object' ? option[displayKey] || option.roleName : option.toString()}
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

// export default SearchableDropdown;


// import { useState, useEffect } from 'react'; 
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
// } from '@/components/ui/select';
// import { Label } from '@radix-ui/react-label';

// interface SearchableDropdownProps {
//   label: string;
//   options: Array<{ _id: string; [key: string]: any } | string | number>;
//   selectedValue: any;
//   onValueChange: (value: string | number | object | any) => void;
//   placeholder: string;
//   displayKey?: string;
//   disabled?: boolean;
//   error?: string;
// }

// const SearchableDropdown = ({
//   label,
//   options,
//   selectedValue,
//   onValueChange,
//   placeholder,
//   disabled,
//   error,
//   displayKey = 'label',  // Default display key as 'categoryName'
// }: SearchableDropdownProps) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filteredOptions, setFilteredOptions] = useState(options);

//   // Filter the options based on the search term
//   useEffect(() => {
//     if (!Array.isArray(options)) return;

//     const filtered = options.filter((option) => {
//       if (typeof option === 'object') {
//         const displayValue = option[displayKey]?.toLowerCase() || ''; // Handle undefined displayKey
//         const roleName = option.roleName?.toLowerCase() || ''; // Handle roleName if applicable
//         return displayValue.includes(searchTerm.toLowerCase()) || roleName.includes(searchTerm.toLowerCase());
//       }

//       return option.toString().toLowerCase().includes(searchTerm.toLowerCase());
//     });

//     setFilteredOptions(filtered);
//   }, [searchTerm, options, displayKey]);

//   // Helper to display the selected value in the dropdown
//   const getDisplayValue = () => {
//     if (!selectedValue) return '';
//     if (typeof selectedValue === 'object') {
//       return selectedValue[displayKey] || selectedValue.roleName || placeholder; // Use displayKey or roleName, fallback to placeholder
//     }
//     return selectedValue.toString();
//   };

//   return (
//     <div className="flex flex-col w-full space-y-2 font-inter">
//       <Label className="font-interMedium text-[14px]">{label}</Label>

//       {disabled ? (
//         // Display the selected value in view mode
//         <div className="flex items-center h-12 text-sm border rounded-lg border-placeholderColor pl-7">
//           {getDisplayValue()}
//         </div>
//       ) : (
//         <Select
//           onValueChange={(value) => {
//             const selectedOption = options.find(
//               (option) => (typeof option === 'object' ? option._id : option) === value
//             );
//             onValueChange(selectedOption); // Pass selected object or primitive back to parent
//           }}
//           disabled={disabled}
//           value={typeof selectedValue === 'object' ? selectedValue._id : selectedValue} // Ensure correct value is passed
//         >
//           <SelectTrigger className={`border border-placeholderColor rounded-lg h-12 pl-7 ${!selectedValue ? 'text-black' : ''}`}>
//             {selectedValue ? (
//               <span className="pl-0 text-sm text-black">
//                 {typeof selectedValue === 'object' ? selectedValue[displayKey] || selectedValue.roleName : selectedValue}
//               </span>
//             ) : (
//               <span className="pl-0 text-sm text-black">
//                 {placeholder}
//               </span>
//             )}
//           </SelectTrigger>

//           <SelectContent className="py-2 border border-solid">
//             <SelectGroup>
//               {/* Search Input */}
//               <div className="px-3 py-2">
//                 <input
//                   type="text"
//                   className="w-full px-2 py-1 text-sm border-none rounded-md focus:outline-none"
//                   placeholder="Search here..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//               </div>

//               {/* Filtered options */}
//               {filteredOptions.length > 0 ? (
//                 filteredOptions.map((option, index) => (
//                   <SelectItem
//                     key={index}
//                     value={typeof option === 'object' ? option._id : option.toString()}
//                   >
//                     {typeof option === 'object' ? option[displayKey] || option.roleName : option.toString()}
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

// export default SearchableDropdown;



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

// interface SearchableDropdownProps {
//   label: string;
//   options: Array<{ _id: string;[key: string]: any } | string | number>;
//   selectedValue: any;
//   onValueChange: (value: string | number | object | any) => void;
//   placeholder: string;
//   displayKey?: string;
//   disabled?: boolean;
//   error?: string;
// }

// const SearchableDropdown = ({
//   label,
//   options,
//   selectedValue,
//   onValueChange,
//   placeholder,
//   disabled,
//   error,
//   displayKey = 'categoryName',
// }: SearchableDropdownProps) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filteredOptions, setFilteredOptions] = useState(options);

//   useEffect(() => {
//     console.log(filteredOptions, 'filterd options')
//     if (!Array.isArray(options)) return;

//     const filtered = options.filter((option) => {
//       if (typeof option === 'object') {
//         const displayValue = option[displayKey]?.toLowerCase() || '';
//         const roleName = option.roleName?.toLowerCase() || '';
//         const couponName = option.couponName?.toLowerCase() || '';
//         return displayValue.includes(searchTerm.toLowerCase()) || couponName.includes(searchTerm.toLowerCase()) || roleName.includes(searchTerm.toLowerCase());
//       }

//       return option.toString().toLowerCase().includes(searchTerm.toLowerCase());
//     });

//     setFilteredOptions(filtered);

//   }, [searchTerm, options, displayKey]);



//   // Helper to display selected value in the dropdown
//   const getDisplayValue = () => {
//     if (!selectedValue) return '';
//     if (typeof selectedValue === 'object') {
//       return selectedValue[displayKey] || placeholder;
//     }
//     return selectedValue.toString();
//   };


//   return (
//     <div className="flex flex-col w-full space-y-2 font-inter">
//       <Label className="font-interMedium text-[14px]">{label}</Label>

//       {disabled ? (
//         // Show the selected value in view mode
//         <div className="flex items-center h-12 text-sm border rounded-lg border-placeholderColor pl-7">
//           {getDisplayValue()}
//         </div>
//       ) : (
//         <Select
//           onValueChange={(value) => {
//             const selectedOption = options.find(
//               (option) => (typeof option === 'object' ? option._id : option) === value
//             );
//             onValueChange(selectedOption);
//           }}
//           disabled={disabled}
//           value={typeof selectedValue === 'object' ? selectedValue._id : selectedValue} // Ensure correct value is passed
//         >
//           <SelectTrigger className="h-12 border rounded-lg border-placeholderColor pl-7">
//             <SelectValue
//               className={`text-xs pl-7 ${selectedValue ? 'text-black' : 'text-placeholderColor'}`}
//               placeholder={getDisplayValue() || placeholder}
//             />
//           </SelectTrigger>
//           <SelectContent className="py-2 overflow-x-hidden overflow-y-auto border border-solid max-h-60">
//             <SelectGroup>
//               <div className="px-3 py-2">
//                 <input
//                   type="text"
//                   className="w-full px-2 py-1 text-xs border-none rounded-md focus:outline-none"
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
//                   >
//                     {typeof option === 'object' ? option[displayKey] || option.couponName || option.roleName : option.toString()}
//                   </SelectItem>
//                 ))
//               ) : (
//                 <div className="px-3 py-2 text-xs text-placeholderColor">No options found</div>
//               )}
//             </SelectGroup>
//           </SelectContent>
//         </Select>
//       )}

//       {error && <p className="text-xs text-red-500">{error}</p>}
//     </div>
//   );
// };

// export default SearchableDropdown;

import { useState, useMemo, useRef } from 'react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@radix-ui/react-label';

interface SearchableDropdownProps {
  label: string;
  options: Array<{ _id: string;[key: string]: any } | string | number>;
  selectedValue: any;
  onValueChange: (value: string | number | object | any) => void;
  placeholder: string;
  displayKey?: string;
  disabled?: boolean;
  error?: string;
}

const SearchableDropdown = ({
  label,
  options,
  selectedValue,
  onValueChange,
  placeholder,
  disabled,
  error,
  displayKey = 'categoryName',
}: SearchableDropdownProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null); // Ref for input

  // Memoize filtered options to avoid unnecessary recalculations
  const filteredOptions = useMemo(() => {
    if (!searchTerm) return options; // Return all options when no search term is present

    return options.filter((option) => {
      if (typeof option === 'object') {
        const displayValue = option[displayKey]?.toLowerCase() || '';
        const roleName = option.roleName?.toLowerCase() || '';
        const couponName = option.couponName?.toLowerCase() || '';
        return (
          displayValue.includes(searchTerm.toLowerCase()) ||
          couponName.includes(searchTerm.toLowerCase()) ||
          roleName.includes(searchTerm.toLowerCase())
        );
      }
      return option.toString().toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [searchTerm, options, displayKey]);

  // Focus on the input field to avoid losing focus after typing
  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // Handle changes in the input field
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setIsDropdownOpen(true); // Ensure dropdown remains open after typing
  };

  // Handle selection from dropdown
  const handleSelectChange = (value: string | number | object) => {
    const selectedOption = options.find(
      (option) => (typeof option === 'object' ? option._id : option) === value
    );
    onValueChange(selectedOption);
    setSearchTerm(''); // Clear search term after selection
    setIsDropdownOpen(false); // Close the dropdown after selection
  };

  const getDisplayValue = () => {
    if (!selectedValue) return '';
    if (typeof selectedValue === 'object') {
      return selectedValue[displayKey] || placeholder;
    }
    return selectedValue.toString();
  };

  return (
    <div className="flex flex-col w-full space-y-2 font-inter">
      <Label className="font-interMedium text-[14px]">{label}</Label>

      {disabled ? (
        <div className="flex items-center h-12 text-sm border rounded-lg border-placeholderColor pl-7" style={{ cursor: 'not-allowed' }} >
          {getDisplayValue()}
        </div>
      ) : (
        <Select
          onValueChange={handleSelectChange}
          disabled={disabled}
          value={typeof selectedValue === 'object' ? selectedValue._id : selectedValue}
          open={isDropdownOpen}
          onOpenChange={(open) => setIsDropdownOpen(open)} // Control dropdown open state
        >
          <SelectTrigger className="h-12 border rounded-lg border-placeholderColor pl-7">
            <SelectValue
              className={`text-xs pl-7 ${selectedValue ? 'text-black' : 'text-placeholderColor'}`}
              placeholder={getDisplayValue() || placeholder}
            />
          </SelectTrigger>
          <SelectContent className="py-2 overflow-y-auto border border-solid max-h-60">
            <SelectGroup>
              <div className="px-3 py-2">
                <input
                  ref={inputRef} // Assign ref for focus management
                  type="text"
                  className="w-full px-2 py-1 text-xs border-none rounded-md focus:outline-none"
                  placeholder="Search here..."
                  value={searchTerm}
                  onChange={handleInputChange} // Trigger on change
                  onFocus={handleFocus} // Ensure focus is maintained
                />
              </div>

              <div className="overflow-y-auto max-h-40">
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((option, index) => (
                    <SelectItem
                      key={index}
                      value={typeof option === 'object' ? option._id : option.toString()}
                      className="hover:bg-gray-100"
                    >
                      {typeof option === 'object' ? option[displayKey] || option.couponName || option.roleName : option.toString()}
                    </SelectItem>
                  ))
                ) : (
                  <div className="px-3 py-2 text-xs text-placeholderColor">No options found</div>
                )}
              </div>
            </SelectGroup>
          </SelectContent>
        </Select>
      )}

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};

export default SearchableDropdown;
