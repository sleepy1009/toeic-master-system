import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import api from '../../services/api';
import { toast } from '../../utils/swal';
import { Book, Clock, Zap, X, ChevronRight, Lock, AlertCircle } from 'lucide-react';

const ExamList = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [selectedExam, setSelectedExam] = useState(null);
  const [examMode, setExamMode] = useState('full');
  const [selectedParts, setSelectedParts] = useState([]);
  const [timeLimit, setTimeLimit] = useState(120);
  const [isLoading, setIsLoading] = useState(true);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    setIsLoading(true);
    api.get('/exams')
      .then(res => setExams(res.data))
      .catch(err => {
        console.error("Lỗi lấy danh sách đề:", err);
        toast.fire({ icon: 'error', title: 'Không thể tải danh sách đề thi' });
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleTogglePart = (partNum) => {
    setSelectedParts(prev =>
      prev.includes(partNum) ? prev.filter(p => p !== partNum) : [...prev, partNum]
    );
  };

  const handleStartExam = () => {
    if (!isAuthenticated) {
      toast.fire({ icon: 'warning', title: 'Vui lòng đăng nhập để thi thử và lưu lịch sử!' });
      navigate('/login');
      return;
    }

    if (examMode === 'practice' && selectedParts.length === 0) {
      toast.fire({ icon: 'warning', title: 'Vui lòng chọn ít nhất 1 Part để luyện tập!' });
      return;
    }

    navigate(`/exam/${selectedExam._id}`, {
      state: {
        mode: examMode,
        parts: examMode === 'full' ? [1, 2, 3, 4, 5, 6, 7] : selectedParts,
        timeLimit: examMode === 'full' ? selectedExam.duration : timeLimit
      }
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F5F2F2' }}>
      <div className="max-w-7xl mx-auto mb-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-5xl font-extrabold mb-4 leading-tight" style={{ color: '#2B2A2A' }}>
            Chọn đề thi và
            <br />
            <span style={{
              backgroundImage: 'linear-gradient(to right, #5A7ACD, #464a62)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              bắt đầu luyện tập
            </span>
          </h1>
          <p className="text-lg max-w-3xl mx-auto mt-4" style={{ color: '#2B2A2A', opacity: 0.65 }}>
            Hơn {exams.length} đề thi thử được chuẩn bị sẵn. Tùy chỉnh cách làm bài theo lộ trình riêng của bạn.
          </p>
        </div>
      </div>

      {isLoading && (
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-80 bg-white rounded-2xl border animate-pulse" style={{ borderColor: '#e8e4e4' }} />
            ))}
          </div>
        </div>
      )}

      {!isLoading && exams.length > 0 && (
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {exams.map((exam, index) => (
              <div
                key={exam._id}
                className="group relative h-full bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 cursor-pointer border"
                style={{ borderColor: '#e8e4e4' }}
                onClick={() => setSelectedExam(exam)}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(135deg, rgba(90,122,205,0.08), rgba(254,176,93,0.08))' }}
                />

                <div className="relative p-8 h-full flex flex-col">
                  <div
                    className="inline-flex w-8 h-8 items-center justify-center rounded-xl text-white font-bold text-lg mb-4"
                    style={{ background: 'linear-gradient(135deg, #5A7ACD, #4a6abf)' }}
                  >
                    #{index + 1}
                  </div>

                  <h3
                    className="text-xl font-bold mb-3 transition-colors"
                    style={{ color: '#2B2A2A' }}
                  >
                    {exam.title}
                  </h3>

                  <p className="text-sm mb-6 flex-grow line-clamp-2" style={{ color: '#2B2A2A', opacity: 0.6 }}>
                    {exam.description || 'Đề thi thử chuẩn TOEIC'}
                  </p>

                  <div className="space-y-3 mb-8 pt-6 border-t" style={{ borderColor: '#e8e4e4' }}>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(90,122,205,0.12)' }}>
                        <Clock className="w-5 h-5" style={{ color: '#5A7ACD' }} />
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: '#2B2A2A', opacity: 0.5 }}>Thời gian thi</p>
                        <p className="text-sm font-semibold" style={{ color: '#2B2A2A' }}>{exam.duration} phút</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(254,176,93,0.15)' }}>
                        <Zap className="w-5 h-5" style={{ color: '#FEB05D' }} />
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: '#2B2A2A', opacity: 0.5 }}>Tổng số câu</p>
                        <p className="text-sm font-semibold" style={{ color: '#2B2A2A' }}>{exam.total_questions} câu hỏi</p>
                      </div>
                    </div>
                  </div>

                  <button
                    className="w-full text-white font-bold py-3 rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                    style={{ background: 'linear-gradient(to right, #5A7ACD, #4a6abf)' }}
                  >
                    <span>Thiết lập làm bài</span>
                    <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isLoading && exams.length === 0 && (
        <div className="max-w-md mx-auto text-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(90,122,205,0.12)' }}>
            <Book className="w-8 h-8" style={{ color: '#5A7ACD' }} />
          </div>
          <h3 className="text-xl font-bold mb-2" style={{ color: '#2B2A2A' }}>Chưa có đề thi</h3>
          <p style={{ color: '#2B2A2A', opacity: 0.65 }}>Đội ngũ của chúng tôi đang chuẩn bị các đề thi. Vui lòng quay lại sau.</p>
        </div>
      )}

      {selectedExam && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setSelectedExam(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 z-10"
              style={{ backgroundColor: '#F5F2F2', color: '#2B2A2A' }}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 md:p-12">
              <div className="mb-8">
                <h2 className="text-2xl font-extrabold mb-2" style={{ color: '#2B2A2A' }}>{selectedExam.title}</h2>
                <p style={{ color: '#2B2A2A', opacity: 0.6 }}>{selectedExam.total_questions} câu hỏi • {selectedExam.duration} phút</p>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-bold mb-4 uppercase tracking-wide" style={{ color: '#2B2A2A' }}>Chế độ làm bài</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => {
                      setExamMode('full');
                      setSelectedParts([]);
                      setTimeLimit(120);
                    }}
                    className="relative p-6 rounded-2xl border-2 transition-all duration-300 text-left"
                    style={{
                      borderColor: examMode === 'full' ? '#5A7ACD' : '#e8e4e4',
                      backgroundColor: examMode === 'full' ? 'rgba(90,122,205,0.08)' : '#ffffff',
                    }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg" style={{ color: '#2B2A2A' }}>Thi Full Test</h3>
                        <p className="text-sm mt-1" style={{ color: '#2B2A2A', opacity: 0.6 }}>Đầy đủ 7 Parts</p>
                      </div>
                      <div
                        className="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all"
                        style={{
                          backgroundColor: examMode === 'full' ? '#5A7ACD' : 'transparent',
                          borderColor: examMode === 'full' ? '#5A7ACD' : '#d1cece',
                        }}
                      >
                        {examMode === 'full' && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 text-sm font-semibold" style={{ color: '#5A7ACD' }}>
                      <Clock className="w-4 h-4" />
                      <span>120 phút</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setExamMode('practice');
                      setSelectedParts([]);
                    }}
                    className="relative p-6 rounded-2xl border-2 transition-all duration-300 text-left"
                    style={{
                      borderColor: examMode === 'practice' ? '#FEB05D' : '#e8e4e4',
                      backgroundColor: examMode === 'practice' ? 'rgba(254,176,93,0.1)' : '#ffffff',
                    }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg" style={{ color: '#2B2A2A' }}>Luyện Tập</h3>
                        <p className="text-sm mt-1" style={{ color: '#2B2A2A', opacity: 0.6 }}>Tùy chỉnh Parts</p>
                      </div>
                      <div
                        className="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all"
                        style={{
                          backgroundColor: examMode === 'practice' ? '#FEB05D' : 'transparent',
                          borderColor: examMode === 'practice' ? '#FEB05D' : '#d1cece',
                        }}
                      >
                        {examMode === 'practice' && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 text-sm font-semibold" style={{ color: '#FEB05D' }}>
                      <Zap className="w-4 h-4" />
                      <span>Linh hoạt</span>
                    </div>
                  </button>
                </div>
              </div>

              {examMode === 'practice' && (
                <div
                  className="space-y-8 mb-8 p-6 rounded-2xl border"
                  style={{ backgroundColor: 'rgba(254,176,93,0.07)', borderColor: 'rgba(254,176,93,0.3)' }}
                >
                  <div>
                    <label className="block text-sm font-bold mb-4" style={{ color: '#2B2A2A' }}>Chọn Parts muốn luyện tập</label>
                    <div className="grid grid-cols-4 gap-3">
                      {[1, 2, 3, 4, 5, 6, 7].map(num => (
                        <button
                          key={num}
                          onClick={() => handleTogglePart(num)}
                          className="py-3 px-2 rounded-xl font-bold text-sm transition-all duration-200 border-2 transform hover:scale-105"
                          style={{
                            backgroundColor: selectedParts.includes(num) ? '#FEB05D' : '#ffffff',
                            color: selectedParts.includes(num) ? '#ffffff' : '#2B2A2A',
                            borderColor: selectedParts.includes(num) ? '#FEB05D' : '#e8e4e4',
                            boxShadow: selectedParts.includes(num) ? '0 4px 12px rgba(254,176,93,0.35)' : 'none',
                          }}
                        >
                          Part {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-4" style={{ color: '#2B2A2A' }}>Giới hạn thời gian</label>
                    <select
                      value={timeLimit}
                      onChange={(e) => setTimeLimit(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-white border-2 rounded-xl focus:outline-none font-semibold transition-all"
                      style={{ borderColor: '#e8e4e4', color: '#2B2A2A' }}
                    >
                      <option value={0}>⏱ Không giới hạn thời gian</option>
                      <option value={15}>15 phút</option>
                      <option value={30}>30 phút</option>
                      <option value={45}>45 phút</option>
                      <option value={60}>60 phút</option>
                      <option value={90}>90 phút</option>
                    </select>
                  </div>
                </div>
              )}

              {examMode === 'full' && (
                <div
                  className="mb-8 p-6 rounded-2xl border"
                  style={{ backgroundColor: 'rgba(90,122,205,0.07)', borderColor: 'rgba(90,122,205,0.2)' }}
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: '#5A7ACD' }}>
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1" style={{ color: '#2B2A2A' }}>Trải nghiệm thi thực tế</h4>
                      <p className="text-sm leading-relaxed" style={{ color: '#2B2A2A', opacity: 0.7 }}>
                        Tất cả 7 Parts với thời gian khoá cứng 120 phút. Audio tự động chuyển Part. Không được tua ngược hoặc dừng, đúng như kỳ thi thực.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {examMode === 'practice' && (
                <div className="mb-8 p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">
                    <span className="font-semibold">Lưu ý:</span> Chế độ luyện tập hiện tại chỉ dùng để dàn giao diện. API chính thức sẽ sớm được hỗ trợ đầy đủ.
                  </p>
                </div>
              )}

              {!isAuthenticated && (
                <div
                  className="mb-8 p-4 rounded-2xl border flex items-start space-x-3"
                  style={{ backgroundColor: 'rgba(90,122,205,0.07)', borderColor: 'rgba(90,122,205,0.2)' }}
                >
                  <Lock className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#5A7ACD' }} />
                  <p className="text-sm" style={{ color: '#2B2A2A', opacity: 0.8 }}>
                    <span className="font-semibold">Cần đăng nhập</span> để lưu kết quả và theo dõi tiến độ học tập.
                  </p>
                </div>
              )}

              <div className="flex gap-4">
                <button
                  onClick={() => setSelectedExam(null)}
                  className="flex-1 px-6 py-4 border-2 font-bold rounded-xl transition-all duration-200"
                  style={{ borderColor: '#e8e4e4', color: '#2B2A2A', backgroundColor: '#ffffff' }}
                >
                  Quay lại
                </button>
                <button
                  onClick={handleStartExam}
                  className="flex-1 px-6 py-4 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-1 flex items-center justify-center space-x-2"
                  style={{ background: 'linear-gradient(to right, #5A7ACD, #4a6abf)' }}
                >
                  <Zap className="w-5 h-5" />
                  <span>Bắt đầu ngay</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default ExamList;