import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface RoomCardProps {
    title: string;
    available: number;
    total: number;
    price: number;
    unit: string;

}

const RoomCard: React.FC<RoomCardProps> = ({
    title,
    available,
    total,
    price,
    unit,

}) => {
    return (
        <Card className='border-customLightGray p-10 space-y-2'>
            <CardHeader className="p-0">
                <CardTitle className="text-base font-inter w-full">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-2">

                <p className="text-lg font-interMedium">
                    <span className="font-interSemibold  text-[23px]">{available}</span>/{total}
                </p>
                <div className="text-2xl font-interMedium text-customRed">
                    $ {price}<span className="text-base font-interMedium text-customBlueGray">/ {unit}</span>
                </div>

            </CardContent>
        </Card>
    );
};

export default RoomCard;
