import * as React from 'react';
import { ChevronDown } from 'lucide-react';

type Options = {
  label: string;
  value: string;
};

type DropdownProps = {
  id: string;
  options?: Options[] | string[];
  register?: any;
  placeholder?: string;
  value?: string;
  required?: boolean;
  onChange?: (value: string) => void;
  disabled?: boolean;
};

const Dropdown: React.FC<DropdownProps> = ({
  id,
  options = [],
  register,
  placeholder = 'Select an option',
  value = '',
  required,
  onChange,
  disabled = false,
}) => {
  const [selected, setSelected] = React.useState(value);

  // Sync the internal selected state when the value prop changes
  React.useEffect(() => {
    setSelected(value || '');
  }, [value]);

  const isStringArray =
    Array.isArray(options) && typeof options[0] === 'string';
  const safeOptions = isStringArray
    ? (options as string[]).map((option) => ({ label: option, value: option }))
    : (options as Options[]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    setSelected(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <div className="relative w-full">
      <select
        id={id}
        {...(register ? register(id) : {})}
        value={selected}
        onChange={handleChange}
        className={`border border-solid border-placeholderColor pl-7 text-sm p-3 h-[50px] focus:outline-none rounded-xl w-full appearance-none font-inter ${
          selected === '' ? 'text-placeholderColor' : 'text-black font-inter'
        }`}
        required={required}
        disabled={disabled}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {safeOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute transform -translate-y-1/2 pointer-events-none top-1/2 text-placeholderColor right-3" />
    </div>
  );
};

export default Dropdown;
