const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Student = require('./models/Student');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected Successfully'))
.catch(err => console.error('MongoDB Connection Error:', err));

// Routes

// Get all students
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get student by roll number
app.get('/api/students/:rollNumber', async (req, res) => {
  try {
    const student = await Student.findOne({ rollNumber: req.params.rollNumber });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add new student
app.post('/api/students', async (req, res) => {
  try {
    const { name, rollNumber, class: studentClass, totalFees } = req.body;
    
    // Check if student already exists
    const existingStudent = await Student.findOne({ rollNumber });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student with this roll number already exists' });
    }

    const student = new Student({
      name,
      rollNumber,
      class: studentClass,
      totalFees,
      paidFees: 0,
      feeHistory: []
    });

    const newStudent = await student.save();
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Bulk add students
app.post('/api/students/bulk', async (req, res) => {
  try {
    const students = req.body.students;
    
    if (!Array.isArray(students) || students.length === 0) {
      return res.status(400).json({ message: 'Invalid student data' });
    }

    const studentsToAdd = students.map(s => ({
      name: s.name,
      rollNumber: s.rollNumber,
      class: s.class,
      totalFees: s.totalFees,
      paidFees: 0,
      feeHistory: []
    }));

    const result = await Student.insertMany(studentsToAdd, { ordered: false });
    res.status(201).json({ 
      message: `${result.length} students added successfully`,
      students: result 
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Some students already exist with duplicate roll numbers' });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
});

// Record fee payment
app.post('/api/students/:rollNumber/fee', async (req, res) => {
  try {
    const { amount, date } = req.body;
    const student = await Student.findOne({ rollNumber: req.params.rollNumber });
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    student.paidFees += parseFloat(amount);
    student.feeHistory.push({ amount: parseFloat(amount), date });
    
    await student.save();
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete student
app.delete('/api/students/:rollNumber', async (req, res) => {
  try {
    const student = await Student.findOneAndDelete({ rollNumber: req.params.rollNumber });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update student
app.put('/api/students/:rollNumber', async (req, res) => {
  try {
    const { name, class: studentClass, totalFees } = req.body;
    const student = await Student.findOne({ rollNumber: req.params.rollNumber });
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    if (name) student.name = name;
    if (studentClass) student.class = studentClass;
    if (totalFees) student.totalFees = totalFees;

    await student.save();
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
