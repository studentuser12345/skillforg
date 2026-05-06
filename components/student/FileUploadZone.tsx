'use client';

import React, { useState } from 'react';
import { Upload, X, File as FileIcon, CheckCircle2, AlertCircle } from 'lucide-react';

interface FileUploadZoneProps {
  onFileSelect: (file: File | null) => void;
}

export const FileUploadZone = ({ onFileSelect }: FileUploadZoneProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const acceptedTypes = ['.pdf', '.doc', '.docx', '.zip', '.py', '.js', '.txt', '.sql', '.cpp'];
  const maxSize = 10 * 1024 * 1024; // 10MB

  const handleFile = (selectedFile: File) => {
    setError('');
    const extension = '.' + selectedFile.name.split('.').pop()?.toLowerCase();
    
    if (!acceptedTypes.includes(extension)) {
      setError('File type not supported.');
      return;
    }

    if (selectedFile.size > maxSize) {
      setError('File exceeds 10MB limit.');
      return;
    }

    setFile(selectedFile);
    onFileSelect(selectedFile);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    onFileSelect(null);
  };

  return (
    <div className="space-y-4">
      <div 
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
          isDragging ? 'border-primary bg-primary/5' : 'border-card-border hover:border-primary/50'
        } ${file ? 'bg-success/5 border-success/30' : ''}`}
      >
        <div className="flex flex-col items-center gap-3">
          {file ? (
            <div className="p-3 bg-success/10 rounded-full text-success">
              <CheckCircle2 size={32} />
            </div>
          ) : (
            <div className="p-3 bg-background rounded-full text-text-secondary">
              <Upload size={32} />
            </div>
          )}
          
          <div>
            <p className="text-sm font-semibold text-text-primary">
              {file ? 'File ready for submission' : 'Drag & drop your file here or'}
            </p>
            {!file && (
              <label className="text-sm font-bold text-primary hover:underline cursor-pointer">
                Browse files
                <input 
                  type="file" 
                  className="hidden" 
                  onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                />
              </label>
            )}
          </div>
          
          <p className="text-xs text-text-secondary">
            {file ? `Selected: ${file.name}` : `Accepted: ${acceptedTypes.join(', ')} (Max 10MB)`}
          </p>
        </div>
      </div>

      {file && (
        <div className="bg-white border border-card-border rounded-lg p-3 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <FileIcon size={20} className="text-primary flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{file.name}</p>
              <p className="text-xs text-text-secondary">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
          <button 
            onClick={removeFile}
            className="p-1.5 hover:bg-danger/10 text-text-secondary hover:text-danger rounded-md transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 text-danger text-xs font-medium bg-danger/5 p-2 rounded-lg border border-danger/10">
          <AlertCircle size={14} />
          {error}
        </div>
      )}
    </div>
  );
};
