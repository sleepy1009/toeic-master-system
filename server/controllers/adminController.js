const User = require('../models/User');
const Exam = require('../models/Exam');
const QuestionGroup = require('../models/QuestionGroup');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ updatedAt: -1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.toggleUserBan = async (req, res) => {
    try {
        const { uid } = req.params;
        const user = await User.findOne({ uid });
        if (!user) return res.status(404).json({ message: 'Không tìm thấy user' });

        user.is_banned = !user.is_banned;
        await user.save();
        res.status(200).json({ message: `Đã ${user.is_banned ? 'khóa' : 'mở khóa'} tài khoản thành công`, user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.toggleExamStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const exam = await Exam.findById(id);
        if (!exam) return res.status(404).json({ message: 'Không tìm thấy đề thi' });

        exam.is_active = !exam.is_active;
        await exam.save();
        res.status(200).json({ message: `Đã ${exam.is_active ? 'hiện' : 'ẩn'} đề thi`, exam });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.importExamJson = async (req, res) => {
    try {
        const { examInfo, questionGroups } = req.body;

        if (!examInfo || !questionGroups || !Array.isArray(questionGroups)) {
            return res.status(400).json({ message: 'Cấu trúc JSON không hợp lệ' });
        }

        const newExam = new Exam({
            title: examInfo.title,
            description: examInfo.description,
            total_questions: examInfo.total_questions || 200,
            duration: examInfo.duration || 120,
            audio_url: examInfo.audio_url,
            is_active: true
        });
        const savedExam = await newExam.save();

        const formattedGroups = questionGroups.map(group => ({
            ...group,
            exam_id: savedExam._id
        }));

        await QuestionGroup.insertMany(formattedGroups);

        res.status(201).json({ message: 'Thêm đề thi thành công', exam_id: savedExam._id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllExamsForAdmin = async (req, res) => {
    try {
        const exams = await Exam.find().sort({ createdAt: -1 }); 
        res.status(200).json(exams);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};