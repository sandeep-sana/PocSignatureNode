const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  empId: { type: String, required: true, unique: true, trim: true },
  name:   { type: String, required: true, trim: true },
  dept:   { type: String, required: true, trim: true },
  email:  { type: String, required: true, unique: true, lowercase: true, trim: true },
  consent:{ type: Boolean, default: false } // consent fits better as boolean
}, { 
  timestamps: true // adds createdAt & updatedAt fields automatically
});

module.exports = mongoose.model('Employee', employeeSchema);
