import React, { useState, useEffect } from 'react';
import './App.css';
import StudentForm from './components/StudentForm';
import FeeForm from './components/FeeForm';
import StudentList from './components/StudentList';
import BulkImport from './components/BulkImport';
import * as api from './services/api';

function App() {
  const [students, setStudents] = useState([]);
  const [searchClass, setSearchClass] = useState('');
  const [searchRoll, setSearchRoll] = useState('');
  const [activeTab, setActiveTab] = useState('list');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch students from database on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getAllStudents();
      setStudents(data);
    } catch (err) {
      setError('Failed to load students. Make sure the server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addStudent = async (student) => {
    try {
      setLoading(true);
      const newStudent = await api.addStudent(student);
      setStudents([...students, newStudent]);
      return true;
    } catch (err) {
      alert(err.message || 'Failed to add student');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const bulkAddStudents = async (studentList) => {
    try {
      setLoading(true);
      const result = await api.bulkAddStudents(studentList);
      await fetchStudents(); // Refresh the list
      return true;
    } catch (err) {
      alert(err.message || 'Failed to add students');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const recordFee = async (rollNumber, amount, date) => {
    try {
      setLoading(true);
      const updatedStudent = await api.recordFeePayment(rollNumber, amount, date);
      setStudents(students.map(s => 
        s.rollNumber === rollNumber ? updatedStudent : s
      ));
      return true;
    } catch (err) {
      alert(err.message || 'Failed to record fee');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter(student => {
    if (searchRoll) {
      return student.rollNumber.toLowerCase().includes(searchRoll.toLowerCase());
    }
    if (searchClass) {
      return student.class.toLowerCase() === searchClass.toLowerCase();
    }
    return true;
  });

  return (
    <div className="App">
      <header className="header">
        <h1>School Management System</h1>
        {loading && <p style={{margin: '0.5rem 0', fontSize: '0.9rem'}}>Loading...</p>}
        {error && <p style={{margin: '0.5rem 0', fontSize: '0.9rem', color: '#ffcdd2'}}>{error}</p>}
      </header>

      <div className="container">
        <div className="tabs no-print">
          <button 
            className={activeTab === 'list' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('list')}
          >
            Student List
          </button>
          <button 
            className={activeTab === 'add' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('add')}
          >
            Add Student
          </button>
          <button 
            className={activeTab === 'bulk' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('bulk')}
          >
            Bulk Import
          </button>
          <button 
            className={activeTab === 'fee' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('fee')}
          >
            Record Fee
          </button>
        </div>

        {activeTab === 'list' && (
          <StudentList 
            students={filteredStudents}
            searchClass={searchClass}
            setSearchClass={setSearchClass}
            searchRoll={searchRoll}
            setSearchRoll={setSearchRoll}
          />
        )}

        {activeTab === 'add' && (
          <StudentForm onAddStudent={addStudent} loading={loading} />
        )}

        {activeTab === 'bulk' && (
          <BulkImport onBulkAdd={bulkAddStudents} loading={loading} />
        )}

        {activeTab === 'fee' && (
          <FeeForm students={students} onRecordFee={recordFee} loading={loading} />
        )}
      </div>
    </div>
  );
}

export default App;
