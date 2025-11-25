const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Simple file-based storage
const DATA_FILE = path.join(__dirname, 'students.json');

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// Helper functions
const readData = () => {
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Routes

// Get all students
app.get('/api/students', (req, res) => {
  try {
    const students = readData();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get student by roll number
app.get('/api/students/:rollNumber', (req, res) => {
  try {
    const students = readData();
    const student = students.find(s => s.rollNumber === req.params.rollNumber);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add new student
app.post('/api/students', (req, res) => {
  try {
    const { name, rollNumber, class: studentClass, totalFees } = req.body;
    const students = readData();
    
    // Check if student already exists
    const existingStudent = students.find(s => s.rollNumber === rollNumber);
    if (existingStudent) {
      return res.status(400).json({ message: 'Student with this roll number already exists' });
    }

    const newStudent = {
      _id: Date.now().toString(),
      name,
      rollNumber,
      class: studentClass,
      totalFees: parseFloat(totalFees),
      paidFees: 0,
      feeHistory: [],
      createdAt: new Date().toISOString()
    };

    students.push(newStudent);
    writeData(students);
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Bulk add students
app.post('/api/students/bulk', (req, res) => {
  try {
    const studentsToAdd = req.body.students;
    
    if (!Array.isArray(studentsToAdd) || studentsToAdd.length === 0) {
      return res.status(400).json({ message: 'Invalid student data' });
    }

    const students = readData();
    const newStudents = [];

    studentsToAdd.forEach((s, index) => {
      // Skip if roll number already exists
      if (!students.find(existing => existing.rollNumber === s.rollNumber)) {
        newStudents.push({
          _id: (Date.now() + index).toString(),
          name: s.name,
          rollNumber: s.rollNumber,
          class: s.class,
          totalFees: parseFloat(s.totalFees),
          paidFees: 0,
          feeHistory: [],
          createdAt: new Date().toISOString()
        });
      }
    });

    students.push(...newStudents);
    writeData(students);
    
    res.status(201).json({ 
      message: `${newStudents.length} students added successfully`,
      students: newStudents 
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Record fee payment
app.post('/api/students/:rollNumber/fee', (req, res) => {
  try {
    const { amount, date } = req.body;
    const students = readData();
    const studentIndex = students.findIndex(s => s.rollNumber === req.params.rollNumber);
    
    if (studentIndex === -1) {
      return res.status(404).json({ message: 'Student not found' });
    }

    students[studentIndex].paidFees += parseFloat(amount);
    students[studentIndex].feeHistory.push({ 
      amount: parseFloat(amount), 
      date 
    });
    
    writeData(students);
    res.json(students[studentIndex]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete student
app.delete('/api/students/:rollNumber', (req, res) => {
  try {
    const students = readData();
    const filteredStudents = students.filter(s => s.rollNumber !== req.params.rollNumber);
    
    if (students.length === filteredStudents.length) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    writeData(filteredStudents);
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', storage: 'File-based' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Using file-based storage (students.json)');
});
