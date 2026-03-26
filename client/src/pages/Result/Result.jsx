import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { CheckCircle, XCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';

const Result = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedPart, setExpandedPart] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/exams/result/${id}`)
      .then(res => setData(res.data))
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) return <div className="flex h-screen items-center justify-center font-bold text-[#2B2A2A]">Đang phân tích kết quả...</div>;
  if (!data) return <div className="text-center mt-20 text-red-500">Lỗi: Không tải được dữ liệu</div>;

  const { scoreInfo, detailedReview } = data;

  const chartData = Object.keys(scoreInfo.part_analysis).map(key => {
    const partData = scoreInfo.part_analysis[key];
    const percentage = partData.total > 0 ? Math.round((partData.correct / partData.total) * 100) : 0;
    return {
      part: key.replace('_', ' ').toUpperCase(),
      "Độ chính xác (%)": percentage,
      fullMark: 100
    };
  });

  return (
    <div className="min-h-screen bg-[#F5F2F2] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-[#2B2A2A] mb-3">Báo Cáo Điểm Số</h1>
          <p className="text-[#2B2A2A] opacity-70">Phân tích năng lực và đối chiếu đáp án chi tiết</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[#E0DDD8] p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-[#E0DDD8]">
            <div className="p-4">
              <p className="text-sm font-bold text-[#2B2A2A] opacity-60 uppercase tracking-wide">Listening Score</p>
              <p className="mt-3 text-5xl font-extrabold text-[#5A7ACD]">{scoreInfo.listening_score}</p>
              <p className="mt-2 text-sm text-[#2B2A2A] opacity-50">/ 495</p>
            </div>
            <div className="p-4">
              <p className="text-sm font-bold text-[#2B2A2A] opacity-60 uppercase tracking-wide">Reading Score</p>
              <p className="mt-3 text-5xl font-extrabold text-[#5A7ACD]">{scoreInfo.reading_score}</p>
              <p className="mt-2 text-sm text-[#2B2A2A] opacity-50">/ 495</p>
            </div>
            <div className="p-4 bg-[#FEB05D] bg-opacity-10 rounded-xl md:rounded-none md:bg-transparent">
              <p className="text-sm font-bold text-[#2B2A2A] opacity-60 uppercase tracking-wide">Total Score</p>
              <p className="mt-3 text-6xl font-extrabold text-[#FEB05D]">{scoreInfo.total_score}</p>
              <p className="mt-2 text-sm text-[#2B2A2A] opacity-50">/ 990</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[#E0DDD8] p-8">
          <h2 className="text-2xl font-bold text-[#2B2A2A] mb-8 text-center">Phân tích kỹ năng theo Part</h2>
          <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid strokeDasharray="3 3" stroke="#E0DDD8" />
                <PolarAngleAxis 
                  dataKey="part" 
                  tick={{ fill: '#2B2A2A', fontSize: 12, fontWeight: 'bold' }} 
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#2B2A2A', fontSize: 11 }} />
                <Radar 
                  name="Tỷ lệ đúng" 
                  dataKey="Độ chính xác (%)" 
                  stroke="#5A7ACD" 
                  fill="#5A7ACD" 
                  fillOpacity={0.3} 
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[#E0DDD8] p-8">
          <h2 className="text-2xl font-bold text-[#2B2A2A] mb-6">Xem lại bài làm & Giải thích</h2>
          
          <div className="space-y-4">
            {[1,2,3,4,5,6,7].map(partNum => {
              const groupsInPart = detailedReview.filter(g => g.part === partNum);
              if (groupsInPart.length === 0) return null;

              const isExpanded = expandedPart === partNum;

              return (
                <div key={partNum} className="border border-[#E0DDD8] rounded-xl overflow-hidden">
                  <button 
                    onClick={() => setExpandedPart(isExpanded ? null : partNum)}
                    className="w-full flex items-center justify-between p-4 bg-[#F5F2F2] hover:bg-[#E0DDD8] transition"
                  >
                    <span className="font-bold text-[#2B2A2A] text-lg">Part {partNum}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-6 h-6 text-[#5A7ACD]" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-[#5A7ACD]" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="p-6 bg-white divide-y divide-[#E0DDD8]">
                      {groupsInPart.map(group => (
                        <div key={group._id} className="py-6 first:pt-2 last:pb-2">
                          
                          {group.image_url && (
                            <img 
                              src={group.image_url} 
                              alt="Context" 
                              className="max-w-sm mb-4 border border-[#E0DDD8] rounded-lg"
                            />
                          )}
                          {group.passage_text && (
                            <div className="bg-[#F5F2F2] p-4 rounded-lg text-sm mb-4 whitespace-pre-wrap text-[#2B2A2A]">
                              {group.passage_text}
                            </div>
                          )}

                          <div className="space-y-6">
                            {group.questions.map(q => (
                              <div key={q.question_number} className="pl-4 border-l-4 border-[#5A7ACD]">
                                <div className="flex items-start">
                                  <span className="font-bold text-[#2B2A2A] w-8">{q.question_number}.</span>
                                  <div className="flex-1">
                                    {q.text && (
                                      <p className="font-semibold text-[#2B2A2A] mb-4">{q.text}</p>
                                    )}
                                    
                                    <div className="flex flex-col sm:flex-row gap-3 mb-4">
                                      <div className={`flex items-center px-4 py-2 rounded-lg text-sm font-semibold border-2 ${
                                        q.is_correct 
                                          ? 'bg-green-50 border-green-300 text-green-700' 
                                          : 'bg-red-50 border-red-300 text-red-700'
                                      }`}>
                                        Bạn chọn: <span className="ml-2">{q.user_choice || 'Bỏ trống'}</span>
                                      </div>
                                      <div className="flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-[#5A7ACD] bg-opacity-10 border-2 border-[#5A7ACD] text-[#5A7ACD]">
                                        Đáp án: <span className="ml-2">{q.correct_answer}</span>
                                      </div>
                                      {q.is_correct ? (
                                        <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                                      ) : (
                                        <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                                      )}
                                    </div>

                                    <div className="bg-[#5A7ACD] bg-opacity-5 border border-[#5A7ACD] border-opacity-30 p-4 rounded-lg">
                                      <div className="flex items-center text-[#5A7ACD] font-bold mb-2">
                                        <AlertCircle className="w-4 h-4 mr-2" />
                                        Giải thích chi tiết
                                      </div>
                                      <p className="text-[#2B2A2A] text-sm opacity-80 whitespace-pre-wrap">
                                        {q.explanation || 'Đang cập nhật giải thích...'}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center pt-6">
          <Link 
            to="/exams" 
            className="inline-flex items-center px-10 py-4 bg-[#5A7ACD] text-white font-bold rounded-xl hover:bg-[#4A6AAD] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            Quay lại Thư viện đề
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Result;