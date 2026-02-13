import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

interface FacilitiesCheckboxGroupProps {
    facilities: string[];
    selectedFacilities: string[];
    onChange: (updatedSelection: string[]) => void;
}

const FacilitiesCheckboxGroup: React.FC<FacilitiesCheckboxGroupProps> = ({ facilities, selectedFacilities, onChange }) => {
    const handleCheckboxChange = (facility: string) => {
        const updatedSelection = selectedFacilities.includes(facility)
            ? selectedFacilities.filter(f => f !== facility)
            : [...selectedFacilities, facility];
        onChange(updatedSelection);
    };

    return (
        <div className="space-y-2">
            {facilities.map(facility => (
                <div key={facility} className="flex items-center space-x-2">
                    <Checkbox
                        id={`facility-${facility}`}
                        checked={selectedFacilities.includes(facility)}
                        onChange={() => handleCheckboxChange(facility)}
                    />
                    <Label htmlFor={`facility-${facility}`} className="text-sm font-medium">
                        {facility}
                    </Label>
                </div>
            ))}
        </div>
    );
};

export default FacilitiesCheckboxGroup;
