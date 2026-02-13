import React from 'react';

interface RoomCardProps {
    roomNumber: string;

    roomStatus: string;
    roomStatusList: { [key: string]: string };  // New prop for room status list
}

const RoomCard: React.FC<RoomCardProps> = ({ roomNumber, roomStatus, roomStatusList }) => {
    // Determine the card classes based on room status


    const getCardClasses = (status: string): string => {
        const statusKey = Object.keys(roomStatusList).find(key => roomStatusList[key] === status);
        switch (statusKey) {
            case 'AVAILABLE':
                return 'bg-customGreen2 text-black';
            case 'USED':
                return 'bg-customPink text-Black';
            case 'CLEAN':
                return 'bg-customLightBlue text-black';
            case 'MAINTAIN':
                return 'bg-customYellow text-black';
            default:
                return 'border border-customLightGray text-black bg-white';  // Default classes
        }
    };

    const cardClasses = getCardClasses(roomStatus);


    return (
        <div className={`flex flex-col items-center justify-between p-2 rounded-sm shadow-sm w-[44px] h-[51px] relative ${cardClasses}`}>

            <div className={`flex items-center justify-center w-10 h-10 font-interBold text-xs`}>
                <span className="font-bold text-customBlack4">{roomNumber}</span>
            </div>

        </div>
    );
};

export default RoomCard;
