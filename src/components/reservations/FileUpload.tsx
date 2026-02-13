import { Upload } from "lucide-react";
import CustomLabel from "@/components/customComponents/CustomLabel";
import React, { useState } from "react";

type FileUploadProps = {
    register: any;
    errors: any;
    id: string;
    setValue: any;
    setError: any;
    label: string;
};

export const FileUpload: React.FC<FileUploadProps> = ({ register, id, setValue, setError, label }) => {
    const [uploadProgress, setUploadProgress] = useState(0);
    const [imageUrl, setImageUrl] = useState('');

    const handleImageUrlChange = (url: string) => {
        setValue(id, url);
        setImageUrl(url);
    }


    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        const fieldId: any = e.target.id; // Explicitly type the fieldId

        if (file) {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('upload_preset', 'xtypbke7');

            try {
                const xhr = new XMLHttpRequest();
                xhr.open('POST', import.meta.env.VITE_APP_CLOUDINARY_API, true);

                // Track upload progress
                xhr.upload.onprogress = (event) => {
                    if (event.lengthComputable) {
                        setUploadProgress((event.loaded / event.total) * 100);
                    }
                };

                // Handle successful response
                xhr.onload = () => {
                    if (xhr.status === 200) {
                        const data = JSON.parse(xhr.responseText);
                        const { secure_url } = data;

                        // Update the form state with the URL
                        setValue(fieldId, secure_url);
                        handleImageUrlChange(secure_url);
                        setUploadProgress(0); // Reset progress on successful upload
                    } else {
                        setError('Upload failed. Please try again.');
                    }
                };

                // Handle error response
                xhr.onerror = () => {
                    setError('Upload failed. Please try again.');
                };

                xhr.send(formData);
            } catch (error) {
                console.error('Error uploading image:', error);
                setError('Failed to upload image. Please try again.');
            }
        }
    };

    return (
        <div className="flex flex-col space-y-1 w-full relative">
            <CustomLabel
                name={label}
                htmlFor={id}
                textSizeClass="text-sm"
            />
            <div className="flex items-center justify-center relative">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt=""
                        className="w-full h-20 object-cover border rounded-lg"
                    />
                ) : (
                    <label
                        htmlFor="nicFront"
                        className="flex items-center justify-center w-full h-20 border rounded-lg border-placeholderColor text-secondary cursor-pointer"
                    >
                        <div className="flex flex-col items-center justify-center">
                            <Upload className="text-3xl mb-3" />
                            <span className="text-xs">
                                {label}
                            </span>
                        </div>
                    </label>
                )}
                <input
                    type="file"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <input type="hidden" name="" id={id} value={imageUrl}     {...register(id)} />
            </div>
            {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="w-full mt-2">
                  <div className="relative pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs">
                        {Math.round(uploadProgress)}%
                      </span>
                    </div>
                    <div className="flex w-full bg-gray-200 h-2">
                      <div
                        className="bg-primary h-2"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {/* {errors && <div className="text-red-600 mt-4">{errors}</div>} */}
        </div>
    )
}