import React, { useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type InputField3Props = {
    id: string;
    label?: string;
    value?: any;
    onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: string;
    className?: string;
    isReadOnly?: boolean;
    disabled?: boolean;
    error?: string;
    placeholder?: string;
    multiline?: boolean;  // Added multiline prop
};

const InputField3: React.FC<InputField3Props> = ({
    id,
    label,
    value,
    onChange,
    type = 'text',
    className = 'text-black border border-solid placeholder:text-placeholderColor placeholder:text-sm font-inter border-placeholderColor',
    isReadOnly = false,
    disabled = false,
    error,
    placeholder,
    multiline = false,  // Default value for multiline prop
}) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (multiline && textareaRef.current) {
            // Adjust the height to fit the content
            textareaRef.current.style.height = 'auto'; // Reset height
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`; // Set height to fit content
        }
    }, [value, multiline]); // Re-run the effect when value or multiline changes

    return (
        <div className='flex flex-col space-y-2'>
            <Label className='flex text-[14px] font-interMedium' htmlFor={id}>
                {label}
            </Label>
            {multiline ? (
                <textarea
                    id={id}
                    value={value}
                    onChange={onChange}
                    readOnly={isReadOnly}
                    disabled={disabled}
                    className={`w-full p-3 pl-7 border border-placeholderColor placeholder:text-sm placeholder:font-inter font-inter rounded-md text-[14px] disabled:opacity-100 ${className} resize-none overflow-hidden focus:outline-none`}
                    placeholder={placeholder}
                    ref={textareaRef} // Attach ref to textarea
                    rows={1} // Initial row count can be 1
                />
            ) : (
                <Input
                    id={id}
                    value={value}
                    onChange={onChange}
                    type={type}
                    readOnly={isReadOnly}
                    disabled={disabled}
                    className={`pl-7  border-placeholderColor placeholder:font-inter font-inter disabled:opacity-100  placeholder:text-placeholderColor ${className}`}
                    placeholder={placeholder}
                />
            )}
            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
};

export default InputField3;
