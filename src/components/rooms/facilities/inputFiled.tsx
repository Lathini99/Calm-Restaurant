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
}) => (
    <div className='flex flex-col space-y-2'>
        <Label className='flex' htmlFor={id}>{label}</Label>
        {isTextArea ? (
            <textarea
                id={id}
                value={value}
                onChange={onChange}
                readOnly={isReadOnly}
                className={`w-full p-4 border border-gray-300 rounded-md ${className}`}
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
            />
        )}
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

    </div >
);

export default InputField;
