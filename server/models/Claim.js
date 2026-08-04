const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  claimAmount: { type: Number, required: true },
  description: { type: String, required: true },
  documentUrl: { type: String, default: '' },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending',
  },
  submissionDate: { type: Date, default: Date.now },
  approvedAmount: { type: Number, default: null },
  insurerComments: { type: String, default: '' },
  submittedBy: { type: String, required: true },
});

module.exports = mongoose.model('Claim', claimSchema);
