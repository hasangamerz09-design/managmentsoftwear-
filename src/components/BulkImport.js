import React, { useState } from 'react';
import './BulkImport.css';

function BulkImport({ onBulkAdd, loading }) {
  const [textData, setTextData] = useState('');
  const [fileData, setFileData] = useState(null);

  const handleTextImport = async () => {
    const lines = textData.trim().split('\n');
    const students = [];

    lines.forEach((line, index) => {
      if (index === 0) return; // Skip header line
      
      const parts = line.split(',').map(p => p.trim());
      if (parts.length >= 4 && parts[0]) {
        students.push({
          name: parts[0],
          rollNumber: parts[1],
          class: parts[2],
          totalFees: parts[3]
        });
      }
    });

    if (students.length > 0) {
      const success = await onBulkAdd(students);
      if (success) {
        setTextData('');
        alert(`${students.length} students added successfully!`);
      }
    } else {
      alert('No valid student data found!');
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target.result;
      const lines = text.trim().split('\n');
      const students = [];

      lines.forEach((line, index) => {
        if (index === 0) return; // Skip header
        
        const parts = line.split(',').map(p => p.trim());
        if (parts.length >= 4 && parts[0]) {
          students.push({
            name: parts[0],
            rollNumber: parts[1],
            class: parts[2],
            totalFees: parts[3]
          });
        }
      });

      if (students.length > 0) {
        const success = await onBulkAdd(students);
        if (success) {
          alert(`${students.length} students imported successfully!`);
          e.target.value = '';
        }
      } else {
        alert('No valid student data found in file!');
      }
    };
    reader.readAsText(file);
  };

  const downloadTemplate = () => {
    const template = 'Name,Roll Number,Class,Total Fees\nJohn Doe,101,10A,50000\nJane Smith,102,10A,50000\nMike Johnson,103,10B,45000';
    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'student_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="bulk-import-container">
      <h2>Bulk Import Students</h2>
      
      <div className="import-section">
        <h3>Method 1: Upload CSV File</h3>
        <p className="instruction">Upload a CSV file with student data</p>
        <div className="file-upload">
          <input
            type="file"
            accept=".csv,.txt"
            onChange={handleFileUpload}
            id="file-input"
          />
          <label htmlFor="file-input" className="file-label">
            Choose CSV File
          </label>
        </div>
        <button onClick={downloadTemplate} className="template-btn">
          Download Template
        </button>
      </div>

      <div className="divider">OR</div>

      <div className="import-section">
        <h3>Method 2: Paste Data</h3>
        <p className="instruction">
          Paste student data in CSV format (Name, Roll Number, Class, Total Fees)
        </p>
        <textarea
          value={textData}
          onChange={(e) => setTextData(e.target.value)}
          placeholder="Name,Roll Number,Class,Total Fees&#10;John Doe,101,10A,50000&#10;Jane Smith,102,10A,50000&#10;Mike Johnson,103,10B,45000"
          rows="10"
          className="text-input"
        />
        <button 
          onClick={handleTextImport} 
          className="import-btn"
          disabled={!textData.trim() || loading}
        >
          {loading ? 'Importing...' : 'Import Students'}
        </button>
      </div>

      <div className="format-info">
        <h4>Format Instructions:</h4>
        <ul>
          <li>First line should be header: Name,Roll Number,Class,Total Fees</li>
          <li>Each student on a new line</li>
          <li>Separate values with commas</li>
          <li>Example: John Doe,101,10A,50000</li>
        </ul>
      </div>
    </div>
  );
}

export default BulkImport;
