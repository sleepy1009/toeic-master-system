const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question_number: { type: Number, required: true }, 
  text: { type: String },
  options: { 
    A: { type: String},
    B: { type: String},
    C: { type: String},
    D: { type: String }
  },
  correct_answer: { type: String, enum: ['A', 'B', 'C', 'D'], required: true },
  explanation: { type: String } 
});

const questionGroupSchema = new mongoose.Schema({
  exam_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  part: { type: Number, required: true, min: 1, max: 7 },
  image_url: { type: String }, 
  passage_text: { type: String }, 
  audio_start_time: { type: Number },
  audio_end_time: { type: Number },
  questions: [questionSchema] 
});

questionGroupSchema.index({ exam_id: 1, part: 1 });

module.exports = mongoose.model('QuestionGroup', questionGroupSchema);