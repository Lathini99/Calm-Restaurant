import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type InputField2Props = {
    id: string;
    label?: string;
    value?: any;
    onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: string;
    className?: string;
    isTextArea?: boolean;
    isReadOnly?: boolean;
    disabled?: boolean; 
    error?: string;
    placeholder?: string;
    icon?: React.ReactNode; // Add an icon prop
};

const InputField2: React.FC<InputField2Props> = ({
    id,
    label,
    value,
    onChange,
    type = 'text',
    className = 'text-black border border-solid placeholder:text-placeholderColor placeholder:text-sm font-inter border-placeholderColor',
    isTextArea = false,
    isReadOnly = false,
    disabled = false,
    error,
    placeholder,
    icon, // Destructure the icon prop
}) => (
    <div className='flex flex-col space-y-2'>
        <Label className='flex text-[14px] font-interMedium' htmlFor={id}>{label}</Label>
        <div className="relative"> {/* Wrap the input in a relative div */}
            {isTextArea ? (
                <textarea
                    id={id}
                    value={value}
                    onChange={onChange}
                    readOnly={isReadOnly}
                    disabled={disabled}
                    className={`w-full p-2 border border-placeholderColor placeholder:font-inter font-inter rounded-md text-[14px] disabled:opacity-100 ${className}`}
                    placeholder={placeholder}
                    rows={4}
                />
            ) : (
                <Input
                    id={id}
                    value={value}
                    onChange={onChange}
                    type={type}
                    readOnly={isReadOnly}
                    disabled={disabled}
                    className={`pl-7 pr-10 border-placeholderColor placeholder:font-inter font-inter disabled:opacity-100 placeholder:text-placeholderColor ${className}`} // Adjust padding for the icon
                    placeholder={placeholder}
                />
            )}
            {icon && ( // Render the icon if it exists
                <span className="absolute transform -translate-y-1/2 cursor-pointer right-2 top-1/2">
                    {icon}
                </span>
            )}
        </div>
        {error && <p className="text-xs text-red-500 font-inter">{error}</p>}
    </div>
);

export default InputField2;
