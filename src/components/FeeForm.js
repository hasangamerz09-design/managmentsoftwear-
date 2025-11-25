import React, { useState } from 'react';
import './FeeForm.css';

function FeeForm({ students, onRecordFee, loading }) {
  const [rollNumber, setRollNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const student = students.find(s => s.rollNumber === rollNumber);
    
    if (!student) {
      alert('Student not found!');
      return;
    }

    if (parseFloat(amount) <= 0) {
      alert('Please enter a valid amount!');
      return;
    }

    const success = await onRecordFee(rollNumber, amount, date);
    if (success) {
      setRollNumber('');
      setAmount('');
      setDate(new Date().toISOString().split('T')[0]);
      alert('Fee recorded successfully!');
    }
  };

  const selectedStudent = students.find(s => s.rollNumber === rollNumber);

  return (
    <div className="form-container">
      <h2>Record Fee Payment</h2>
      <form onSubmit={handleSubmit} className="fee-form">
        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number</label>
          <input
            type="text"
            id="rollNumber"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            placeholder="Enter student roll number"
            list="students-list"
            required
          />
          <datalist id="students-list">
            {students.map(student => (
              <option key={student.id} value={student.rollNumber}>
                {student.name} - {student.class}
              </option>
            ))}
          </datalist>
        </div>

        {selectedStudent && (
          <div className="student-info">
            <p><strong>Name:</strong> {selectedStudent.name}</p>
            <p><strong>Class:</strong> {selectedStudent.class}</p>
            <p><strong>Total Fees:</strong> ₹{selectedStudent.totalFees}</p>
            <p><strong>Paid:</strong> ₹{selectedStudent.paidFees}</p>
            <p><strong>Pending:</strong> ₹{selectedStudent.totalFees - selectedStudent.paidFees}</p>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Recording...' : 'Record Payment'}
        </button>
      </form>
    </div>
  );
}

export default FeeForm;
