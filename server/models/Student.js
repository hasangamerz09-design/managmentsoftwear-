const mongoose = require('mongoose');

const feeHistorySchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true
  },
  date: {
    type: String,
    required: true
  }
});

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  rollNumber: {
    type: String,
    required: true,
    unique: true
  },
  class: {
    type: String,
    required: true
  },
  totalFees: {
    type: Number,
    required: true
  },
  paidFees: {
    type: Number,
    default: 0
  },
  feeHistory: [feeHistorySchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);
