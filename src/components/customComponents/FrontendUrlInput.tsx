import React, { useState } from "react";
import { MdAddCircle, MdClose } from "react-icons/md"; // Import the add and close icons
import InputField2 from "./InputFiled2"; // Update import path as needed

interface FrontendUrlInputProps {
  urls: string[]; // Store as an array
  onUrlsChange: (urls: string[]) => void; // Function to update the URLs
  disabled?: boolean;
  error?: string;
  isViewMode?: boolean; // New prop to determine view mode
}

const FrontendUrlInput: React.FC<FrontendUrlInputProps> = ({
  urls,
  onUrlsChange,
  disabled,
  error,
  isViewMode, // Receive the isViewMode prop
}) => {
  const [newUrl, setNewUrl] = useState("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  // const handleAddUrl = () => {
  //   if (newUrl.trim() && !urls.includes(newUrl)) {
  //     onUrlsChange([...urls, newUrl]);
  //     setNewUrl(""); // Clear input after adding
  //   }
  // };

  const handleAddUrl = () => {
    if (newUrl.trim()) {
      // Check if the URL already exists
      if (urls.includes(newUrl)) {
        setErrorMessage("This URL already exists.");
      } else {
        onUrlsChange([...urls, newUrl]);
        setNewUrl(""); // Clear input after adding
        setErrorMessage(""); // Clear any previous error
      }
    }
  };

  const handleRemoveUrl = (index: number) => {
    const updatedUrls = urls.filter((_, i) => i !== index);
    onUrlsChange(updatedUrls);
  };

  // Convert the array of URLs to a comma-separated string for display
  const urlsString = urls.join(", ");

  return (
    <div className="w-full">
      <div className="gap-2">
        <InputField2
          id="frontendUrls"
          label="Frontend URLs"
          value={isViewMode ? urlsString : newUrl} // Display URLs in view mode
          onChange={(e) => setNewUrl(e.target.value.replace(/,\s*$/, ''))} // Update input
          error={error || errorMessage}
          placeholder="Enter URL"
          disabled={disabled || isViewMode} // Disable if in view mode
          icon={
            newUrl.trim() && !isViewMode ? (
              <MdAddCircle
                onClick={handleAddUrl}
                className={`text-[#C3375F] cursor-pointer ${disabled || isViewMode ? "opacity-50" : ""}`}
                size={24}
              />
            ) : null // Only show the icon if there's text in the input
          }
        />
      </div>
      {!isViewMode && urls.length > 0 && ( 
        <div className="mt-2 p-4 space-y-4 rounded-lg border border-[#C4C4C4]">
          {urls.map((url, index) => (
            <span key={index} className="flex items-center justify-between mb-1">
              <span className="text-[14px] ml-7 font-inter">{url}</span>
              <MdClose
                onClick={() => handleRemoveUrl(index)}
                className={`text-[#C3375F] cursor-pointer mr-2 ${disabled || isViewMode ? "opacity-0 cursor-auto" : ""}`}
                size={24}
              />
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default FrontendUrlInput;
