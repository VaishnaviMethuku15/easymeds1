const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    symptoms: { type: [String], required: true, index: true },
    minAgeYears: { type: Number, default: 0 },
    maxAgeYears: { type: Number, default: 120 },
    allowedFrequencies: {
      type: [String],
      enum: ['acute', 'recurrent', 'chronic'],
      default: ['acute', 'recurrent', 'chronic']
    },
    dosage: { type: String },
    notes: { type: String },
    contraindications: { type: [String], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Medicine', MedicineSchema);





