import React, { useState } from 'react';
import './StudentForm.css';

function StudentForm({ onAddStudent, loading }) {
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    class: '',
    totalFees: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.name && formData.rollNumber && formData.class && formData.totalFees) {
      const success = await onAddStudent(formData);
      if (success) {
        setFormData({ name: '', rollNumber: '', class: '', totalFees: '' });
        alert('Student added successfully!');
      }
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="form-container">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-group">
          <label htmlFor="name">Student Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter student name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number</label>
          <input
            type="text"
            id="rollNumber"
            name="rollNumber"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="Enter roll number"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="class">Class</label>
          <input
            type="text"
            id="class"
            name="class"
            value={formData.class}
            onChange={handleChange}
            placeholder="Enter class (e.g., 10A)"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="totalFees">Total Fees</label>
          <input
            type="number"
            id="totalFees"
            name="totalFees"
            value={formData.totalFees}
            onChange={handleChange}
            placeholder="Enter total fees amount"
            required
          />
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Adding...' : 'Add Student'}
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
