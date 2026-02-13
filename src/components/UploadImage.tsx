import { Paperclip, X } from 'lucide-react';
import React from 'react';

interface UploadImageProps {
    htmlFor: string;
    name: string;
    mainImage?: string;
    images?: string[];
    isViewMode: boolean;
    onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onRemoveImage?: (index: number, isMainImage: boolean) => void; // New prop for removing images
    error?: string;
}

const UploadImage: React.FC<UploadImageProps> = ({
    htmlFor,
    name,
    mainImage,
    images = [],
    isViewMode,
    onFileChange,
    onRemoveImage,
    error,
}) => {
    return (
        <div className="flex flex-col justify-center w-full space-y-2">
            <label htmlFor={htmlFor} className="text-sm text-black font-interMedium">
                {name}
            </label>
            <div className="flex flex-row items-center space-x-4">
                {mainImage && (
                    <div className="relative">
                        <img
                            src={mainImage}
                            alt="Main Image"
                            className="object-cover w-16 h-16 border rounded-md border-placeholderColor"
                        />
                        {!isViewMode && (
                            <button
                                type="button"
                                onClick={() => onRemoveImage && onRemoveImage(0, true)} // Pass index 0 for main image
                                className="absolute top-0 right-0 p-1 text-white bg-red-500 rounded-full"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                )}
                {images.length > 0 && (
                    <div className="flex gap-4">
                        {images.map((url, index) => (
                            <div key={index} className="relative">
                                <img
                                    src={url}
                                    alt={`Uploaded Image ${index}`}
                                    className="object-cover w-16 h-16 border rounded-md border-placeholderColor"
                                />
                                {!isViewMode && (
                                    <button
                                        type="button"
                                        onClick={() => onRemoveImage && onRemoveImage(index, false)}
                                        className="absolute top-0 right-0 p-1 text-white bg-red-500 rounded-full"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
                {!isViewMode && (
                    <div className="relative flex items-center w-full h-12 pl-12 border rounded-md border-placeholderColor">
                        <Paperclip className="absolute w-5 top-1/2 transform -translate-x-1/2 -translate-y-1/2 left-7 rotate-[-45deg] text-placeholderColor" />
                        <label
                            htmlFor={htmlFor}
                            className="flex items-center text-sm cursor-pointer font-inter text-placeholderColor"
                        >
                            Upload Images
                        </label>
                        <input
                            id={htmlFor}
                            type="file"
                            multiple
                            onChange={onFileChange}
                            className="hidden"
                        />
                    </div>
                )}
            </div>
            {error && <p className="text-xs text-red-500 font-inter">{error}</p>}
        </div>
    );
};

export default UploadImage;
