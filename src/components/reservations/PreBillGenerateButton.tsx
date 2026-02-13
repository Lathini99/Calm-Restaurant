// import React, { useState, ReactNode } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { ReceiptText } from 'lucide-react';

// interface PreBillGenerateButtonProps {
//   buttonLabel?: string;
//   buttonClassName?: string;
//   modalContent?: ReactNode;
//   modalClassName?: string;
//   navigateTo?: string;
//   onClick?: () => void;
// }

// const PreBillGenerateButton: React.FC<PreBillGenerateButtonProps> = ({
//   buttonLabel = '',
//   modalContent,
//   modalClassName = '',
//   navigateTo,
//   onClick,
// }) => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const navigate = useNavigate();

//   const handleButtonClick = () => {
//     if (onClick) {
//       onClick();
//     }
//     if (navigateTo) {
//       navigate(navigateTo);
//     } else {
//       setIsModalOpen(true);
//     }
//   };

//   return (
//     <>
//       <Button
//         variant={'outline'}
//         type="button"
//         className="w-48 text-white bg-customRed hover:bg-customPink"
//         onClick={handleButtonClick}
//       >
//         <ReceiptText />
//         <span className="ml-2 text-xs xl:text-sm">{buttonLabel}</span>
//       </Button>
//       {isModalOpen && modalContent && (
//         <div className={modalClassName}>
//           {React.cloneElement(modalContent as React.ReactElement, {
//             onClose: () => setIsModalOpen(false),
//           })}
//         </div>
//       )}
//     </>
//   );
// };

// export default PreBillGenerateButton;


import React, { useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ReceiptText } from 'lucide-react';
import PaymentDetailsModel from '@/pages/Invoice/PaymentDetailsModel';


interface PreBillGenerateButtonProps {
  buttonLabel?: string;
  buttonClassName?: string;
  modalContent?: ReactNode;
  modalClassName?: string;
  navigateTo?: string;
  onClick?: () => void;
}

const PreBillGenerateButton: React.FC<PreBillGenerateButtonProps> = ({
  buttonLabel = '',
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
      setIsModalOpen(true); // Trigger modal open
    }
  };

  return (
    <>
      <Button
        variant={'outline'}
        type="button"
        className="w-48 text-white bg-customRed hover:bg-customPink"
        onClick={handleButtonClick}
      >
        <ReceiptText />
        <span className="ml-2 text-xs xl:text-sm">{buttonLabel}</span>
      </Button>
      {isModalOpen && (
        <div className={modalClassName}>
          <PaymentDetailsModel onClose={() => setIsModalOpen(false)} /> {/* Open modal */}
        </div>
      )}
    </>
  );
};

export default PreBillGenerateButton;
