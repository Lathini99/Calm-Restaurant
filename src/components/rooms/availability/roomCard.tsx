import React from 'react';

interface RoomCardProps {
    roomNumber: string;
    roomType: string;
    bedType: string;
    price: number;
    discount?: number;
    roomStatus: string;
    roomStatusList: { [key: string]: string };  // New prop for room status list
}

const RoomCard: React.FC<RoomCardProps> = ({ roomNumber, roomType, bedType, price, discount, roomStatus, roomStatusList }) => {
    // Determine the card classes based on room status


    const getCardClasses = (status: string): string => {
        const statusKey = Object.keys(roomStatusList).find(key => roomStatusList[key] === status);
        switch (statusKey) {
            case 'AVAILABLE':
                return 'bg-customGreen2 text-black';
            case 'USED':
                return 'bg-customLightRed text-Black';
            case 'CLEAN':
                return 'bg-customLightBlue text-black';
            case 'MAINTAIN':
                return 'bg-customYellow text-black';
            default:
                return 'border border-customLightGray text-black bg-white';  // Default classes
        }
    };

    const cardClasses = getCardClasses(roomStatus);
    const priceClasses = roomStatus === roomStatusList.USED
        ? 'bg-customRed text-white'
        : 'bg-black text-white';


    return (
        <div className={`flex flex-col items-center justify-between p-2 rounded-lg shadow-sm w-[93px]   gap-1 relative ${cardClasses}`}>
            {discount && (
                <div className='absolute bg-customGreen2 right-[2px] top-[2px] px-1 flex items-center justify-center rounded-full font-interMedium text-[7px] text-customGreen3'>
                    <p>{discount}%</p>
                </div>
            )}

            <p className="flex items-center justify-center w-10 h-10 bg-white rounded-full  text-customBlack4 font-interSemibold text-sm">{roomNumber}

            </p>


            <h3 className="text-[12px] font-interMedium capitalize leading-none line-clamp-1">
                {roomType}
            </h3>

            <p className="text-[8px] font-inter text text-customBlack3">{bedType}</p>

            <p className={`flex items-center justify-center  px-3 rounded-full text-[10px] font-interBold ${priceClasses}`}>
                $ {price}
            </p>

        </div>
    );
};

export default RoomCard;
