import * as React from "react";
import { Label } from "@/components/ui/label";

type LabelProps = {
    name: string;
    htmlFor: string;
    textSizeClass?: string;
    color?: string;
    disabled?: boolean; 
};

const CustomLabel: React.FC<LabelProps> = ({ name, htmlFor, textSizeClass = "text-[14px]", color = "#000000" }) => {

    return (
        <Label
            className={`${textSizeClass} font-interMedium text-${color} capitalize `}
            htmlFor={htmlFor}
        >
            {name}
        </Label>
    );
};

export default CustomLabel;
