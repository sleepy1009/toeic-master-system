const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const verifyToken = require('../middleware/authMiddleware');
const verifyAdmin = require('../middleware/adminMiddleware'); 

router.use(verifyToken, verifyAdmin);

router.get('/users', adminController.getAllUsers);
router.put('/users/:uid/toggle-ban', adminController.toggleUserBan);
router.put('/exams/:id/toggle-status', adminController.toggleExamStatus);
router.post('/exams/import', adminController.importExamJson);
router.get('/exams', adminController.getAllExamsForAdmin);

module.exports = router;