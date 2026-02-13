import * as React from "react";
import { Button } from "../ui/button";

type ButtonProps = {
    name: string;
    color: string;
    type?: "button" | "submit" | "reset";
    px?: string;
    py?: string;
    onClick?: () => void;
    disabled?: boolean;
    border?: string;
    textColor?: string
};

const CustomButton: React.FC<ButtonProps> = ({
    name,
    color,
    px = "2",
    py = "2",
    onClick,
    disabled,
    type,
    border = "none",
    textColor = "white"
}) => {

    return (
        <Button
            disabled={disabled}
            type={type}
            className={`px-${px} py-${py} w-32 bg-${color} text-${textColor} hover:bg-${color} border border-${border} border-[#C4C4C4] hover:opacity-75 capitalize rounded-lg font-inter`}
            onClick={onClick}
        >
            {name}
        </Button>
    );
};

export default CustomButton;
