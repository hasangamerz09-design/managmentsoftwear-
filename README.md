# School Management System

A React-based school management software for tracking student data and fee payments.

## Features

- Add and manage student records
- Record fee payments with date tracking
- Search students by class or roll number
- Automatic fee status calculation (Paid/Unpaid)
- Print student lists
- Data persistence using localStorage

## Installation

1. Install dependencies:
```
npm install
```

2. Start the development server:
```
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Add Student
- Navigate to "Add Student" tab
- Fill in student details (name, roll number, class, total fees)
- Click "Add Student"

### Record Fee Payment
- Navigate to "Record Fee" tab
- Enter student roll number (autocomplete available)
- Enter payment amount and date
- Click "Record Payment"

### View Students
- Navigate to "Student List" tab
- Search by class to see all students in that class
- Search by roll number to find specific student
- Click "Print List" to print the current view

## Data Storage

All data is stored in browser's localStorage, so it persists across sessions.
