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
    className = '',
    isTextArea = false,
    isReadOnly = false,
    error,
    placeholder,
}) => (
    <div>
        <Label className='flex mb-2 h-4' htmlFor={id}>{label}</Label>
        {isTextArea ? (
            <textarea
                id={id}
                value={value}
                onChange={onChange}
                readOnly={isReadOnly}
                className={`w-full p-2 border  fousborder-placeholderColor rounded-md focus:outline-none ${className}`}
                rows={4}
                placeholder={placeholder}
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
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);

export default InputField;
