import React, { useState, useRef } from 'react';

interface FileUploadProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  acceptedMimeTypes: string;
  onFileSelect: (files: File[]) => void;
  required?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ icon, title, description, acceptedMimeTypes, onFileSelect, required }) => {
  const [fileCount, setFileCount] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ? Array.from(event.target.files) : [];
    setFileCount(files.length);
    onFileSelect(files);
  };

  const handleContainerClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div 
        className="bg-slate-800/30 border-2 border-dashed border-slate-600 rounded-lg p-4 text-center flex flex-col items-center justify-center cursor-pointer hover:border-cyan-500 hover:bg-slate-800/60 transition-colors duration-300 h-full"
        onClick={handleContainerClick}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept={acceptedMimeTypes}
        multiple
      />
      <div className="mb-3">{icon}</div>
      <h4 className="text-sm font-semibold text-gray-200">
        {title} {required && <span className="text-red-500">*</span>}
      </h4>
      <p className="text-xs text-slate-400 mt-1">{description}</p>
      
      {fileCount > 0 ? (
         <div className="mt-3 text-xs bg-green-900/50 text-green-300 px-2 py-1 rounded-md border border-green-700/50">
            Đã chọn {fileCount} tệp
         </div>
      ): (
        <div className="mt-3 text-xs bg-slate-700/50 text-slate-400 px-2 py-1 rounded-md">
            Hỗ trợ .pdf, .docx, .png
        </div>
      )}
    </div>
  );
};
