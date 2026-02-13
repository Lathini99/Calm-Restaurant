import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

type Props = {
    items: { value: string, label: string }[];
    placeholder?: string;
    className?: string;
    onChange?: (value: string) => void;
    error?: string;
}

const DropDownSection = ({ items, placeholder, className, onChange, error }: Props) => {
    return (
        <div>
            <Select onValueChange={onChange} >
                <SelectTrigger className={`w-full ${className}`} >
                    <SelectValue placeholder={placeholder || "Select an option"} />
                </SelectTrigger>
                <SelectContent>
                    {items.map((item, index) => (
                        <SelectItem key={index} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectContent>

            </Select>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    )
}

export default DropDownSection;
