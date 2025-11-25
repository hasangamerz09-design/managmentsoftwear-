const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Get all students
export const getAllStudents = async () => {
  try {
    const response = await fetch(`${API_URL}/students`);
    if (!response.ok) throw new Error('Failed to fetch students');
    return await response.json();
  } catch (error) {
    console.error('Error fetching students:', error);
    throw error;
  }
};

// Add new student
export const addStudent = async (studentData) => {
  try {
    const response = await fetch(`${API_URL}/students`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(studentData),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to add student');
    }
    return await response.json();
  } catch (error) {
    console.error('Error adding student:', error);
    throw error;
  }
};

// Bulk add students
export const bulkAddStudents = async (students) => {
  try {
    const response = await fetch(`${API_URL}/students/bulk`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ students }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to add students');
    }
    return await response.json();
  } catch (error) {
    console.error('Error bulk adding students:', error);
    throw error;
  }
};

// Record fee payment
export const recordFeePayment = async (rollNumber, amount, date) => {
  try {
    const response = await fetch(`${API_URL}/students/${rollNumber}/fee`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ amount, date }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to record fee');
    }
    return await response.json();
  } catch (error) {
    console.error('Error recording fee:', error);
    throw error;
  }
};

// Delete student
export const deleteStudent = async (rollNumber) => {
  try {
    const response = await fetch(`${API_URL}/students/${rollNumber}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete student');
    return await response.json();
  } catch (error) {
    console.error('Error deleting student:', error);
    throw error;
  }
};
