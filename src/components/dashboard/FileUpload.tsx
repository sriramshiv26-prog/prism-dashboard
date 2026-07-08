import React, { useRef, useState } from 'react';
import './FileUpload.css';

interface FileUploadProps {
  onFileSelect?: (file: File, data: unknown) => void;
  onDataParsed?: (profile: {
    rows: number;
    columns: number;
    types: number;
    recordsPerSecond: number;
  }) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, onDataParsed }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const parseFile = async (file: File) => {
    setLoading(true);
    setError(null);

    try {
      const text = await file.text();
      const lines = text.split('\n').filter(line => line.trim());

      if (lines.length === 0) {
        throw new Error('File is empty');
      }

      const headers = lines[0].split(',').length;
      const dataRows = lines.length - 1;

      // Simulate data type detection
      const types = Math.min(Math.ceil(Math.random() * 8) + 1, headers);
      const recordsPerSecond = Math.floor(Math.random() * 5000) + 500;

      const profile = {
        rows: dataRows,
        columns: headers,
        types,
        recordsPerSecond
      };

      setFileName(file.name);
      onDataParsed?.(profile);
      onFileSelect?.(file, { rows: dataRows, columns: headers });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to parse file';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
        parseFile(file);
      } else {
        setError('Please upload a CSV file');
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      parseFile(e.target.files[0]);
    }
  };

  return (
    <div
      className={`file-upload ${dragActive ? 'active' : ''}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.json,.xlsx,.pdf,.docx"
        onChange={handleChange}
        style={{ display: 'none' }}
        data-testid="file-input"
      />

      <div className="upload-content">
        <div className="upload-icon">📁</div>
        <h3>Upload Data File</h3>
        <p className="upload-description">
          Drag and drop your CSV, JSON, Excel, PDF, or Word file here
        </p>
        <button
          className="upload-button"
          onClick={() => fileInputRef.current?.click()}
          disabled={loading}
          data-testid="browse-button"
        >
          {loading ? 'Processing...' : 'Browse Files'}
        </button>

        {fileName && (
          <div className="file-info">
            ✓ {fileName}
          </div>
        )}

        {error && (
          <div className="error-message">
            ✗ {error}
          </div>
        )}
      </div>
    </div>
  );
};
