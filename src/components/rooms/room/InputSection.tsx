import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'

type Props = {
    label: string;
    id: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    className?: string;
    error?: string;
}

const InputSection = ({ label, id, value, onChange, placeholder, className, error }: Props) => {
    return (
        <div className="flex-1">
            <Label className='font-medium' htmlFor={id}>{label}</Label>
            <Input
                id={id}
                value={value}
                onChange={onChange}
                className={`text-secondary mt-3 ${className}`}
                placeholder={placeholder || "Enter value"}

            /> {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    )
}

export default InputSection
