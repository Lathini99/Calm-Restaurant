import * as React from "react";
import { ChevronDown } from "lucide-react"; // Import the ChevronDown icon from Lucide

type CountryOption = "UK" | "Sri Lanka" | "Other";

type DropdownProps = {
    id: string;
    options: CountryOption[];
    register: any; // Assuming you're using React Hook Form
};

const CountryDropdown: React.FC<DropdownProps> = ({ id, options, register }) => {
    const [selected, setSelected] = React.useState("");

    return (
        <div className="relative w-full">
            <select
                id={id}
                {...register(id)}
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className={`border border-solid border-[#C4C4C4] text-sm p-3 focus:outline-none rounded-md w-full appearance-none font-inter ${selected === "" ? "text-customGray2" : "text-black"}`}
                required
            >

                <option value="" disabled>
                    Select your country
                </option>
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
            <ChevronDown className="absolute top-1/2 right-3 transform -translate-y-1/2 pointer-events-none text-customGray2" />
        </div>
    );
};

export default CountryDropdown;
