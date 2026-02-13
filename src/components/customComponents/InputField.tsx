import * as React from "react";
import { Input } from "@/components/ui/input";
import { UseFormRegister, UseFormSetValue } from 'react-hook-form';

type InputFieldProps = {
  className?: string;
  id: string;
  type?: string;
  placeholder?: string;
  borderColor?: string;
  required?: boolean;
  register?: UseFormRegister<any>;
  setValue?: UseFormSetValue<any>;
  value?: string;
  readOnly?: boolean;
  width?: string;
  error?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
};

const InputField: React.FC<InputFieldProps> = ({
  id,
  type = 'text',
  placeholder,
  className,
  required,
  borderColor = 'placeholderColor',
  register,
  setValue,
  value,
  readOnly,
  width = 'full',
  onChange,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (setValue) {
      setValue(id, e.target.value);
    }
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <Input
      id={id}
      type={type}
      placeholder={placeholder}
      className={`w-${width} border rounded-xl text-[14px] border-solid pl-7 border-${borderColor} text-black placeholder:text-placeholderColor font-normal font-inter ${className}`}
      required={required}
      value={value}
      readOnly={readOnly}
      {...(register ? register(id) : {})}
      onChange={handleChange}
    />
  );
};

export default InputField;
