const Exam = require('../models/Exam');
const QuestionGroup = require('../models/QuestionGroup');
const Result = require('../models/Result');
const { calculateSectionScore } = require('../utils/toeicScorer');

exports.getExamData = async (req, res) => {
    try {
        const { id } = req.params;

        const exam = await Exam.findById(id);
        if (!exam) return res.status(404).json({ message: 'Không tìm thấy đề thi' });

        const questionGroups = await QuestionGroup.find({ exam_id: id })
            .select('-questions.correct_answer -questions.explanation')
            .sort({ part: 1, 'questions.question_number': 1 });

        res.status(200).json({
            exam,
            questionGroups
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.submitExam = async (req, res) => {
    try {
        const { exam_id, user_answers, time_taken } = req.body;
        const user_id = req.user.uid;

        const groups = await QuestionGroup.find({ exam_id });
        
        const answerKey = {};
        groups.forEach(group => {
            group.questions.forEach(q => {
                answerKey[q.question_number] = {
                    correct: q.correct_answer,
                    part: group.part
                };
            });
        });

        let listeningCorrect = 0;
        let readingCorrect = 0;
        
        const partAnalysis = {
            part_1: { correct: 0, total: 0 }, part_2: { correct: 0, total: 0 },
            part_3: { correct: 0, total: 0 }, part_4: { correct: 0, total: 0 },
            part_5: { correct: 0, total: 0 }, part_6: { correct: 0, total: 0 },
            part_7: { correct: 0, total: 0 }
        };

        Object.values(answerKey).forEach(item => {
            partAnalysis[`part_${item.part}`].total += 1;
        });

        const formattedAnswers = [];

        user_answers.forEach(ans => {
            const { question_number, user_choice } = ans;
            const target = answerKey[question_number];
            
            if (!target) return;

            const isCorrect = target.correct === user_choice;
            
            formattedAnswers.push({
                question_number,
                user_choice,
                is_correct: isCorrect
            });

            if (isCorrect) {
                partAnalysis[`part_${target.part}`].correct += 1;
                if (target.part <= 4) listeningCorrect += 1;
                else readingCorrect += 1;
            }
        });

        const listeningScore = calculateSectionScore(listeningCorrect, true);
        const readingScore = calculateSectionScore(readingCorrect, false);
        const totalScore = listeningScore + readingScore;

        const newResult = new Result({
            user_id,
            exam_id,
            total_score: totalScore,
            listening_score: listeningScore,
            reading_score: readingScore,
            time_taken,
            part_analysis: partAnalysis,
            answers: formattedAnswers
        });

        await newResult.save();

        res.status(200).json({
            message: 'Nộp bài thành công',
            result_id: newResult._id,
            scores: { totalScore, listeningScore, readingScore },
            partAnalysis
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getResultDetail = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Result.findById(id).lean();
        if (!result) return res.status(404).json({ message: 'Không tìm thấy kết quả' });

        const groups = await QuestionGroup.find({ exam_id: result.exam_id }).lean();
        
        const detailedReview = groups.map(group => {
            const mappedQuestions = group.questions.map(q => {
                const userAnswer = result.answers.find(a => a.question_number === q.question_number);
                return {
                    ...q,
                    user_choice: userAnswer ? userAnswer.user_choice : null,
                    is_correct: userAnswer ? userAnswer.is_correct : false
                };
            });
            return { ...group, questions: mappedQuestions };
        });

        res.status(200).json({
            scoreInfo: {
                total_score: result.total_score,
                listening_score: result.listening_score,
                reading_score: result.reading_score,
                time_taken: result.time_taken,
                part_analysis: result.part_analysis
            },
            detailedReview 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUserHistory = async (req, res) => {
    try {
        const user_id = req.user.uid; 
        
        const history = await Result.find({ user_id })
            .populate('exam_id', 'title')
            .select('-answers -part_analysis')
            .sort({ createdAt: 1 }); 
            
        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllExams = async (req, res) => {
    try {
        const exams = await Exam.find({ is_active: true });
        res.status(200).json(exams);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};