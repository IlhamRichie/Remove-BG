import React, { useCallback, useState } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';
import './Dropzone.css';

interface DropzoneProps {
  onImageSelect: (file: File) => void;
}

export const Dropzone: React.FC<DropzoneProps> = ({ onImageSelect }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onImageSelect(file);
      } else {
        alert('Please drop an image file.');
      }
    }
  }, [onImageSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.type.startsWith('image/')) {
        onImageSelect(file);
      }
    }
  }, [onImageSelect]);

  return (
    <div 
      className={`dropzone-container glass-panel ${isDragging ? 'dragging' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        accept="image/*" 
        id="file-upload" 
        style={{ display: 'none' }} 
        onChange={handleFileInput}
      />
      <label htmlFor="file-upload" className="dropzone-label">
        <div className="icon-wrapper">
          <UploadCloud size={48} className="upload-icon" />
          <ImageIcon size={24} className="image-icon" />
        </div>
        <h3>Upload an image</h3>
        <p className="text-muted mb-4">Drag and drop, or click to browse</p>
        
        <span className="btn btn-primary">
          Select Image
        </span>
        <p className="text-sm text-muted mt-4">Supports PNG, JPG, JPEG</p>
      </label>
    </div>
  );
};
