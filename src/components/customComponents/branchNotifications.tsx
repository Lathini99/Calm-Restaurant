import React from "react";
import { AlertTriangle } from "lucide-react"; // Assuming you are using lucide-react for the icon

interface WarningMessageProps {
  message: string;
}

const WarningMessage: React.FC<WarningMessageProps> = ({ message }) => {
  return (
    <div className="flex items-center p-4 text-red-800 border border-[#C3375F] bg-[#FFEBF1] rounded-md">
      <AlertTriangle className="w-8 h-8 mr-3 text-[#C3375F]" />
      <span className="text-sm text-black font-inter">{message}</span>
    </div>
  );
};

export default WarningMessage;
