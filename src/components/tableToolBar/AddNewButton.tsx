import React, { useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AddNewButtonProps {
    buttonLabel?: string;
    buttonClassName?: string;
    modalContent?: ReactNode;
    modalClassName?: string;
    navigateTo?: string;
    onClick?: () => void;

}

const AddNewButton: React.FC<AddNewButtonProps> = ({
    buttonLabel = 'Add New',
    buttonClassName = '',
    modalContent,
    modalClassName = '',
    navigateTo,
    onClick,

}) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();

    const handleButtonClick = () => {
        if (onClick) {
            onClick();
        }
        if (navigateTo) {
            navigate(navigateTo);
        } else {
            setIsModalOpen(true);
        }
    };

    return (
        <>
            <Button
                variant={'outline'}
                className={`text-customSlate w-36 py-4 flex flex-row  items-center space-x-2 font-inter font-medium${buttonClassName}`}
                onClick={handleButtonClick}
            >
                <Plus className="w-4" />
                <span className="text-xs xl:text-sm">{buttonLabel}</span>
            </Button>
            {isModalOpen && modalContent && (
                <div className={modalClassName}>
                    {React.cloneElement(modalContent as React.ReactElement, {
                        onClose: () => setIsModalOpen(false),
                    })}
                </div>
            )}
        </>
    );
};

export default AddNewButton;
