import { Button } from '@/components/ui/button';
import { Paintbrush } from 'lucide-react';
import React from 'react';

interface ClearButtonProps {
  label?: string;

  className?: string;
  onClick?: () => void;
}

const ClearButton: React.FC<ClearButtonProps> = ({
  label = 'Clear',
  className = '',
  onClick,
}) => {
  return (
    <Button
      variant={'outline'}
      className={`text-customSlate  py-4 flex flex-row  items-center space-x-2 font-inter font-medium ${className}`}
      onClick={onClick}
    >
      <Paintbrush className='w-4 mr-2' />
      <span className='text-xs xl:text-sm'>{label}</span>
    </Button>
  );
};

export default ClearButton;
