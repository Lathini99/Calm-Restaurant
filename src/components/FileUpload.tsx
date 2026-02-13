import React, { ChangeEvent } from 'react';
import { Paperclip } from 'lucide-react';
import CustomLabel from '@/components/customComponents/CustomLabel';

type CustomFileInputProps = {
    id: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    name?: string;
};

const FileUpload: React.FC<CustomFileInputProps> = ({ id, onChange, name }) => {
    return (
        <div className="flex flex-col space-y-2 w-full">
            <CustomLabel htmlFor={id} name={name || "Image Upload"} />
            <div className="flex flex-row items-center space-x-2  border-placeholderColor border-[1.43px] rounded-lg px-7 h-12">
                <Paperclip className="text-placeholderColor w-4 rotate-[-45deg]" />
                <label
                    htmlFor={id}
                    className="cursor-pointer text-placeholderColor font-inter text-[14px]"
                >
                    Upload Image
                </label>
                <input
                    id={id}
                    type="file"
                    onChange={onChange}
                    className="hidden"
                    accept="image/*"
                />
            </div>
        </div>
    );
};

export default FileUpload;
