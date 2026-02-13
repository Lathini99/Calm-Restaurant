import React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { GoGitBranch } from 'react-icons/go';
import { ChevronDown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DropdownItem {
  label: string;
  value: string;
}

interface BranchFieldDropdownProps {
  selectedBranch: string | undefined;
  onBranchChange: (field: string) => void;
  items: DropdownItem[];
  buttonLabel?: string;
  dropdownLabel?: string;
  className?: string;
}

const BranchFieldDropdown: React.FC<BranchFieldDropdownProps> = ({
  selectedBranch,
  onBranchChange,
  items,
  buttonLabel = 'Select Branch',
  dropdownLabel = 'Select Branch',
  className = '',
}) => {
  // const [selectedBranch, setSelectedBranch] = useState<string | null>(null);

  const handleBranchChange = (value: string) => {
    // setSelectedBranch(value);
    onBranchChange(value);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={className}>
        <Button
          variant="outline"
          className="flex items-center p-2 text-secondary border-secondary font-inter"
        >
          <GoGitBranch className="mr-2" />
          {buttonLabel}
          <ChevronDown className="ml-2" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="font-inter">
        <DropdownMenuLabel className="font-interSemibold">
          {dropdownLabel}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {items.map((item) => (
          <DropdownMenuItem
            key={item.value}
            onClick={() => handleBranchChange(item.value)}
            className="relative"
          >
            {selectedBranch === item.value && (
              <span className="absolute left-2 flex items-center justify-center">
                <Check className="h-4 w-4" />
              </span>
            )}
            <span className="ml-6">{item.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default BranchFieldDropdown;
