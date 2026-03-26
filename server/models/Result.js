const mongoose = require('mongoose');

const answerRecordSchema = new mongoose.Schema({
  question_number: { type: Number, required: true },
  user_choice: { type: String, enum: ['A', 'B', 'C', 'D', null] },
  is_correct: { type: Boolean, required: true }
}, { _id: false });

const resultSchema = new mongoose.Schema({
  user_id: { type: String, required: true }, 
  exam_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  total_score: { type: Number, required: true },
  listening_score: { type: Number, required: true },
  reading_score: { type: Number, required: true },
  time_taken: { type: Number, required: true },
  
  part_analysis: {
    part_1: { correct: Number, total: Number },
    part_2: { correct: Number, total: Number },
    part_3: { correct: Number, total: Number },
    part_4: { correct: Number, total: Number },
    part_5: { correct: Number, total: Number },
    part_6: { correct: Number, total: Number },
    part_7: { correct: Number, total: Number }
  },
  
  answers: [answerRecordSchema]
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);