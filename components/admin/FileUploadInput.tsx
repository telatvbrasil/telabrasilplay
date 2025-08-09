
import React, { useState, useRef } from 'react';

interface FileUploadInputProps {
    currentImageUrl: string;
    onFileSelect: (base64: string) => void;
}

const FileUploadInput: React.FC<FileUploadInputProps> = ({ currentImageUrl, onFileSelect }) => {
    const [preview, setPreview] = useState<string>(currentImageUrl);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setPreview(base64String);
                onFileSelect(base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileSelect = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="flex items-center gap-4">
            {preview && (
                <img 
                    src={preview} 
                    alt="Preview" 
                    className="h-12 w-12 object-contain bg-white/10 rounded"
                />
            )}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/png, image/jpeg, image/gif, image/svg+xml"
            />
            <button
                type="button"
                onClick={triggerFileSelect}
                className="px-4 py-2 text-sm bg-brand-light-purple/80 border border-brand-purple text-white rounded-lg hover:bg-brand-purple transition-colors"
            >
                {preview ? 'Trocar Imagem' : 'Selecionar Imagem'}
            </button>
        </div>
    );
};

export default FileUploadInput;
