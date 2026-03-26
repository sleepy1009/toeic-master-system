const mongoose = require('mongoose');

const examSchema = new mongoose.Schema({
  title: { type: String, required: true }, 
  description: { type: String },
  total_questions: { type: Number, default: 200 },
  duration: { type: Number, default: 120 },
  audio_url: { type: String, required: true },
  is_active: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Exam', examSchema);