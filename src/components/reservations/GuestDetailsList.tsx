import React, { useState } from 'react';
import { UseFormRegister } from 'react-hook-form';
import GuestDetails from './GuestDetails';
import { Separator } from '@/components/ui/separator';
import { Plus } from 'lucide-react';

// Define the structure of your form data
interface GuestDetailsFormValues {
    guestFirstName: string[];
    guestLastName: string[];
    guestTitle: string[];
    guestNic: string[];
}

interface GuestDetailsListProps {
    register: UseFormRegister<GuestDetailsFormValues>;
}

const GuestDetailsList: React.FC<GuestDetailsListProps> = ({ register }) => {
    const [items, setItems] = useState<number[]>([0]); // Start with one item

    const addNewItem = () => {
        setItems((prevItems) => [...prevItems, prevItems.length]);
    };

    const removeItem = (index: number) => {
        setItems((prevItems) => prevItems.filter((_, i) => i !== index));
    };

    return (
        <div>
            {items.map((index) => (
                <GuestDetails
                    key={index}
                    index={index}
                    register={register}
                    onRemove={removeItem} options={{
                        titles: [],
                        countries: []
                    }}                />
            ))}
            <div>
                <div className="flex mb-4">
                    <h1 className="font-semibold text-md flex w-80">Guest’s Details (Additional)</h1>
                    <div className="flex w-full pr-5">
                        <Separator className="my-3 w-full bg-[#5B5B5B] opacity-20" />
                    </div>
                    <button
                        type="button"
                        onClick={addNewItem}
                        className="bg-customRed text-white rounded"
                    >
                        <Plus />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GuestDetailsList;
