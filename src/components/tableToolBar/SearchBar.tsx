import React from 'react';
import { Search } from 'lucide-react';
import { Cross2Icon } from '@radix-ui/react-icons';
import { Input } from '../ui/input';

interface SearchBarProps {
  placeholder: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClear?: () => void;
  iconClassName?: string;
  inputClassName?: string;
  containerClassName?: string;
  isFiltered?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  value,
  onChange,
  onClear,
  iconClassName = '',
  inputClassName = '',
  containerClassName = '',
}) => {
  return (
    <div
      className={`border border-secondary border-solid rounded-lg flex flex-row items-center space-x-2 h-10 px-2 ${containerClassName}`}
    >
      <Search className={`text-customSlate w-5 ${iconClassName}`} />
      <Input
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`border-none h-8 placeholder:text-customSlate font-inter ${inputClassName}`}
      />
      {value && onClear && (
        <Cross2Icon
          onClick={onClear}
          className="cursor-pointer hover:opacity-75 w-5"
        />
      )}
    </div>
  );
};

export default SearchBar;
