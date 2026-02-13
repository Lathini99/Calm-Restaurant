import React, { useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface InvoiceButtonProps {
  buttonLabel?: string;
  buttonClassName?: string;
  modalContent?: ReactNode;
  modalClassName?: string;
  navigateTo?: string;
  onClick?: () => void;
}

const InvoiceButton: React.FC<InvoiceButtonProps> = ({
  buttonLabel = 'Invoice',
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
        className="w-32"
        size={'md'}
        onClick={handleButtonClick}
        type="button"
      >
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

export default InvoiceButton;