import React from 'react';
import './StudentList.css';

function StudentList({ students, searchClass, setSearchClass, searchRoll, setSearchRoll }) {
  const handlePrint = () => {
    window.print();
  };

  const clearSearch = () => {
    setSearchClass('');
    setSearchRoll('');
  };

  return (
    <div className="list-container">
      <div className="search-section no-print">
        <h2>Search Students</h2>
        <div className="search-controls">
          <div className="form-group">
            <label htmlFor="searchClass">Search by Class</label>
            <input
              type="text"
              id="searchClass"
              value={searchClass}
              onChange={(e) => {
                setSearchClass(e.target.value);
                setSearchRoll('');
              }}
              placeholder="Enter class (e.g., 10A)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="searchRoll">Search by Roll Number</label>
            <input
              type="text"
              id="searchRoll"
              value={searchRoll}
              onChange={(e) => {
                setSearchRoll(e.target.value);
                setSearchClass('');
              }}
              placeholder="Enter roll number"
            />
          </div>

          <div className="button-group">
            <button onClick={clearSearch} className="clear-btn">Clear Search</button>
            <button onClick={handlePrint} className="print-btn">Print List</button>
          </div>
        </div>
      </div>

      <div className="results-section">
        <h2>
          {searchClass ? `Class ${searchClass} Students` : 
           searchRoll ? 'Search Results' : 
           'All Students'}
          <span className="count">({students.length})</span>
        </h2>

        {students.length === 0 ? (
          <p className="no-results">No students found</p>
        ) : (
          <div className="table-container">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Roll No.</th>
                  <th>Name</th>
                  <th>Class</th>
                  <th>Total Fees</th>
                  <th>Paid</th>
                  <th>Pending</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => {
                  const pending = student.totalFees - student.paidFees;
                  const isPaid = pending <= 0;
                  
                  return (
                    <tr key={student.id}>
                      <td>{student.rollNumber}</td>
                      <td>{student.name}</td>
                      <td>{student.class}</td>
                      <td>₹{student.totalFees}</td>
                      <td>₹{student.paidFees}</td>
                      <td>₹{pending > 0 ? pending : 0}</td>
                      <td>
                        <span className={`status ${isPaid ? 'paid' : 'unpaid'}`}>
                          {isPaid ? 'Paid' : `Unpaid (₹${pending})`}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentList;
