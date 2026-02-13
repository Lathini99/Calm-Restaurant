import React, { ChangeEvent } from "react";
import PhoneInput, { CountryData } from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { Label } from "@/components/ui/label";

type PhoneNumberRoundedProps = {
  id: string;
  label?: string;
  value?: string;
  onChange: (
    value: string,
    data: {} | CountryData,
    event: ChangeEvent<HTMLInputElement>,
    formattedValue: string
  ) => void;
  disabled?: boolean;
  error?: string;
  placeholder?: string;
  country?: string;
};

const PhoneNumberRounded: React.FC<PhoneNumberRoundedProps> = ({
  id,
  label,
  value,
  onChange,
  disabled = false,
  error,
  placeholder,
  country = "us", // Default to 'us' but you can change it as needed
}) => (
  <div className="flex flex-col space-y-1 font-inter ">
    {label && (
      <Label className="flex text-[14px] font-interMedium" htmlFor={id}>
        {label}
      </Label>
    )}
    <PhoneInput
      country={country}
      value={value}
      onChange={onChange}
      disabled={disabled}
      inputProps={{
        id: id,
        placeholder: placeholder,
        autoComplete: "off",
      }}
      containerClass={`w-full border border-placeholderColor h-12 rounded-xl disabled:opacity-100 flex items-center
               `}
      inputStyle={{
        border: "none",
        fontSize: "12px",
      }}
    />
    {error && <p className="text-xs text-red-500">{error}</p>}
    <style>
      {`
    .react-tel-input .flag-dropdown {
      border: none !important;
      background-color: transparent; /* Optional */
    }
    .react-tel-input .country-list {
      border: none !important;
      box-shadow: none !important;
      font-size: 12px !important; /* Correct font-size syntax */
      
    }
  `}
    </style>
  </div>
);

export default PhoneNumberRounded;