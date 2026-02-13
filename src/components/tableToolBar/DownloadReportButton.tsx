import React from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DownloadButtonProps {
    onClick: () => void;
    label?: string;
    className?: string;
}

const DownloadButton: React.FC<DownloadButtonProps> = ({
    onClick,
    label = 'Download Report',
    className = '',
}) => {
    return (
        <Button
            variant={'outline'}
            className={`text-customSlate font-inter font-medium border-secondary py-4 flex flex-row items-center space-x-2 ${className}`}
            onClick={onClick}
        >
            <Download className="w-4" />
            <span className="text-xs xl:text-sm">{label}</span>
        </Button>
    );
};

export default DownloadButton;
