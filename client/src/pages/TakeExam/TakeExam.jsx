import { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate, useBlocker } from 'react-router-dom';
import api from '../../services/api';
import { toast, confirmModal } from '../../utils/swal';
import useExamStore from '../../store/examStore';
import AudioPlayer from '../../components/common/AudioPlayer';
import QuestionItem from '../../components/common/QuestionItem';
import ReadingPassageItem from '../../components/common/ReadingPassageItem';

const PART_INSTRUCTIONS = {
  1: "Photographs: Look at each picture and choose the statement that best describes what you see in the picture.",
  2: "Question-Response: Listen to the question and the three responses. Choose the best response to the question.",
  3: "Conversations: Listen to the conversation and answer the questions that follow.",
  4: "Talks: Listen to the short talk and answer the questions that follow.",
  5: "Incomplete Sentences: Choose the word or phrase that best completes the sentence.",
  6: "Text Completion: Choose the word or phrase that best completes the blanks in the text.",
  7: "Reading Comprehension: Read the passage and answer the questions based on what is stated or implied in the text."
};

const TakeExam = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const config = location.state || { mode: 'full', parts: [1,2,3,4,5,6,7], timeLimit: 120 };

  const { timeLeft, decrementTime, resetExam, answers } = useExamStore();
  const [examData, setExamData] = useState(null);
  const [groups, setGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = ''; 
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  useEffect(() => {
    resetExam(config.timeLimit * 60);

    api.get(`/exams/${id}`)
      .then(res => {
        setExamData(res.data.exam);
        setGroups(res.data.questionGroups);
      })
      .catch(err => {
        console.error("Lỗi lấy đề thi:", err);
        toast.fire({ icon: 'error', title: 'Không tải được đề thi. Kiểm tra lại ID.' });
      })
      .finally(() => setIsLoading(false));
  }, [id]);

  useEffect(() => {
    if (isLoading || timeLeft <= 0) return;
    const timerId = setInterval(decrementTime, 1000);
    return () => clearInterval(timerId);
  }, [isLoading, timeLeft, decrementTime]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const scrollToQuestion = (questionNum) => {
    const element = document.getElementById(`question-${questionNum}`);
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = async () => {
    const result = await confirmModal.fire({
      title: 'Nộp bài thi?',
      text: "Bạn có chắc chắn muốn nộp bài và kết thúc bài thi không?",
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Có, nộp bài ngay!',
      cancelButtonText: 'Chưa, để xem lại'
    });

    if (result.isConfirmed) {
      try {
        const formattedAnswers = Object.entries(answers).map(([qNum, choice]) => ({
          question_number: parseInt(qNum),
          user_choice: choice
        }));

        const payload = {
          exam_id: id,
          time_taken: (config.timeLimit * 60) - timeLeft,
          user_answers: formattedAnswers
        };

        const res = await api.post('/exams/submit', payload);
        toast.fire({ icon: 'success', title: 'Nộp bài thành công!' });
        navigate(`/result/${res.data.result_id}`);
      } catch (error) {
        console.error("Lỗi nộp bài:", error);
        toast.fire({ icon: 'error', title: 'Có lỗi xảy ra khi nộp bài.' });
      }
    }
  };

  if (isLoading) return (
    <div className="flex h-screen items-center justify-center text-xl font-bold" style={{ backgroundColor: '#F5F2F2', color: '#2B2A2A' }}>
      Đang tải đề thi...
    </div>
  );

  const isLowTime = timeLeft < 300;
  const answeredCount = Object.keys(answers).length;
  const progressPct = (answeredCount / examData?.total_questions) * 100;

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ backgroundColor: '#F5F2F2' }}>

      <header
        className="flex items-center justify-between px-6 shrink-0 z-30"
        style={{
          height: '72px',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid rgba(43,42,42,0.08)',
          boxShadow: '0 1px 8px rgba(0,0,0,0.04)',
        }}
      >
        <h1 className="text-base font-bold hidden md:block w-1/4 truncate" style={{ color: '#2B2A2A' }}>
          {examData?.title}
        </h1>

        <div className="flex-1 flex justify-center">
          <AudioPlayer src="/audio/test1_p1.mp3" />
        </div>

        <div className="flex items-center gap-5 w-1/4 justify-end">
          <div
            className="text-xl font-mono font-bold"
            style={{ color: isLowTime ? '#e05252' : '#5A7ACD' }}
          >
            {isLowTime && (
              <span style={{ animation: 'pulse 1s infinite' }}>⏱ </span>
            )}
            {!isLowTime && '⏱ '}
            {formatTime(timeLeft)}
          </div>

          <button
            onClick={handleSubmit}
            className="text-sm font-bold px-5 py-2 rounded-lg transition-all"
            style={{ backgroundColor: '#FEB05D', color: '#2B2A2A' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f0a04e'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#FEB05D'}
          >
            NỘP BÀI
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">

        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth" style={{ backgroundColor: '#F5F2F2' }}>
          <div className="max-w-5xl mx-auto">
            {groups.map((group, index) => {
              const isNewPart = index === 0 || group.part !== groups[index - 1].part;
              return (
                <div key={group._id}>
                  {isNewPart && (
                    <div
                      className="mb-8 p-5 rounded-xl"
                      style={{
                        backgroundColor: 'rgba(90,122,205,0.07)',
                        borderLeft: '4px solid #5A7ACD',
                      }}
                    >
                      <h3 className="text-lg font-extrabold mb-1.5 uppercase tracking-wide" style={{ color: '#5A7ACD' }}>
                        Part {group.part}
                      </h3>
                      <p className="text-sm italic" style={{ color: '#2B2A2A', opacity: 0.65 }}>
                        {PART_INSTRUCTIONS[group.part]}
                      </p>
                    </div>
                  )}

                  {group.part === 6 || group.part === 7 ? (
                    <ReadingPassageItem data={group} />
                  ) : (
                    <QuestionItem data={group} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div
          className="w-72 flex flex-col shrink-0 z-20"
          style={{
            backgroundColor: '#ffffff',
            borderLeft: '1px solid rgba(43,42,42,0.08)',
            boxShadow: '-4px 0 15px -3px rgba(0,0,0,0.04)',
          }}
        >
          <div className="p-4" style={{ borderBottom: '1px solid rgba(43,42,42,0.08)' }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: '#2B2A2A' }}>Bảng câu hỏi</h3>
            <div className="w-full rounded-full h-1.5" style={{ backgroundColor: 'rgba(43,42,42,0.08)' }}>
              <div
                className="h-1.5 rounded-full transition-all"
                style={{ width: `${progressPct}%`, backgroundColor: '#5A7ACD' }}
              />
            </div>
            <p className="text-xs mt-2 text-right" style={{ color: '#2B2A2A', opacity: 0.45 }}>
              {answeredCount} / {examData?.total_questions} đã làm
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            {[1, 2, 3, 4, 5, 6, 7].map((partNum) => {
              const groupsInPart = groups.filter(g => g.part === partNum);
              if (groupsInPart.length === 0) return null;

              const questionsInPart = groupsInPart
                .flatMap(g => g.questions)
                .map(q => q.question_number)
                .sort((a, b) => a - b);

              return (
                <div key={partNum} style={{ borderBottom: '1px solid rgba(43,42,42,0.07)', paddingBottom: '16px' }}>
                  <h4
                    className="text-xs font-bold mb-3 inline-block px-2 py-1 rounded-md"
                    style={{ backgroundColor: '#F5F2F2', color: '#2B2A2A', opacity: 0.7 }}
                  >
                    Part {partNum} · {questionsInPart[0]}–{questionsInPart[questionsInPart.length - 1]}
                  </h4>
                  <div className="grid grid-cols-5 gap-1.5">
                    {questionsInPart.map(num => {
                      const answered = !!answers[num];
                      return (
                        <button
                          key={num}
                          onClick={() => scrollToQuestion(num)}
                          className="h-8 rounded text-xs font-semibold transition-all"
                          style={{
                            backgroundColor: answered ? '#5A7ACD' : '#ffffff',
                            color: answered ? '#ffffff' : '#2B2A2A',
                            border: answered ? '1px solid #5A7ACD' : '1px solid rgba(43,42,42,0.15)',
                          }}
                          onMouseEnter={e => {
                            if (!answered) {
                              e.currentTarget.style.borderColor = '#5A7ACD';
                              e.currentTarget.style.color = '#5A7ACD';
                            }
                          }}
                          onMouseLeave={e => {
                            if (!answered) {
                              e.currentTarget.style.borderColor = 'rgba(43,42,42,0.15)';
                              e.currentTarget.style.color = '#2B2A2A';
                            }
                          }}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
    </div>
  );
};

export default TakeExam;