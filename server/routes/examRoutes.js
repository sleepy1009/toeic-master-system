const express = require('express');
const router = express.Router();
const examController = require('../controllers/examController');
const verifyToken = require('../middleware/authMiddleware');

router.get('/:id', examController.getExamData);
router.get('/result/:id', examController.getResultDetail);

router.post('/submit', verifyToken, examController.submitExam);

router.get('/history/me', verifyToken, examController.getUserHistory);

router.get('/', examController.getAllExams);

module.exports = router;