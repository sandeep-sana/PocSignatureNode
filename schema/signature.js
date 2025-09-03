const mongoose = require('mongoose');

const signatureSchema = new mongoose.Schema({
  empId: { 
    type: mongoose.Schema.Types.ObjectId, // <-- correct usage
    ref: 'Employee', // this should match your Employee model name
    required: true
  },
  signature: { 
    type: String, // will hold base64 image string or file path/URL
    required: true
  }
}, { timestamps: true }); // adds createdAt / updatedAt fields

module.exports = mongoose.model('Signature', signatureSchema);
