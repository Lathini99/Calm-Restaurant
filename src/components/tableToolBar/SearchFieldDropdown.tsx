import React, { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DropdownItem {
  label: string;
  value: string;
}

interface SearchFieldDropdownProps {
  onFieldChange: (field: string) => void;
  items: DropdownItem[];
  buttonLabel?: string;
  dropdownLabel?: string;
  className?: string;
  scrollable?: boolean;
 
}

const SearchFieldDropdown: React.FC<SearchFieldDropdownProps> = ({
  onFieldChange,
  items,
  buttonLabel = '',
  dropdownLabel = 'Select Search Field',
  className = '',
  scrollable = false,
 
}) => {
  const [selectedField, setSelectedField] = useState<string | null>(null);

  const handleFieldChange = (value: string) => {
    setSelectedField(value);
    onFieldChange(value);
  };
  

  const displayLabel = buttonLabel || 'All';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={className}>
        <Button
          variant="outline"
          className="p-2 text-secondary border-secondary font-inter"
        >
          {displayLabel} <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className={`font-inter ${scrollable ? "max-h-60 overflow-y-auto" : ""}`}>
        <DropdownMenuLabel className="font-interSemibold">
          {dropdownLabel}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {items.map((item) => (
          <DropdownMenuItem
            key={item.value}
            onClick={() => handleFieldChange(item.value)}
            className="relative"
          >
            {selectedField === item.value && (
              <span className="absolute flex items-center justify-center left-2">
                <Check className="w-4 h-4" />
              </span>
            )}
            <span className="ml-6">{item.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SearchFieldDropdown;
