import React from 'react';

interface TableCardProps {
  tableNumber: string;
  tableStatus: string;
}

const TableCard: React.FC<TableCardProps> = ({ tableNumber, tableStatus }) => {
  // Determine the background color class based on the table status
  const getStatusClass = (status: string): string => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-customGreen4';
      case 'RESERVED':
        return 'bg-customPink4';
      default:
        return 'border border-customLightGray text-black bg-white';
    }
  };

  const statusClass = getStatusClass(tableStatus);

  return (
    <div
      className={`flex items-center justify-center p-2 rounded-sm shadow-sm w-[51px] h-[51px] ${statusClass}`}
    >
      <span className="text-xs font-bold text-black">{`${tableNumber}`}</span>
    </div>
  );
};

export default TableCard;
