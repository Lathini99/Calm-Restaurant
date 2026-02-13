import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type InputFieldProps = {
    id: string;
    label: string;
    value: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: string;
    className?: string;
    isTextArea?: boolean;
    isReadOnly?: boolean;
    error?: string;
    placeholder?: string;

};

const InputField: React.FC<InputFieldProps> = ({
    id,
    label,
    value,
    onChange,
    type = 'text',
    className = 'placeholder:text-placeholderColor placeholder:text-xs font-inter pl-7 border border-solid border-placeholderColor',
    isTextArea = false,
    isReadOnly = false,
    error,
    placeholder,
}) => (
    <div className='flex flex-col space-y-3 font-inter'>
        <Label className='flex text-text-[14px]' htmlFor={id}>{label}</Label>
        {isTextArea ? (
            <textarea
                id={id}
                value={value}
                onChange={onChange}
                readOnly={isReadOnly}
                className={`w-full p-2 border border-placeholderColor rounded-md ${className}`}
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
                className={className}
                placeholder={placeholder}
            />
        )}
        {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
);

export default InputField;
