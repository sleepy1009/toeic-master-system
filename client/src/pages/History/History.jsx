import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const HistoryPage = () => {
  const [historyData, setHistoryData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const { token, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated || !token) return;

    api.get('/exams/history/me')
      .then(res => setHistoryData(res.data))
      .catch(err => console.error("Lỗi tải lịch sử:", err))
      .finally(() => setIsLoading(false));
  }, [token, isAuthenticated]);

  if (isLoading || !token) return (
    <div className="flex justify-center items-center h-screen font-bold text-xl" style={{ backgroundColor: '#F5F2F2', color: '#2B2A2A' }}>
      Đang đồng bộ dữ liệu...
    </div>
  );

  const chartData = historyData.map((item, index) => ({
    name: `Lần ${index + 1}`,
    "Listening": item.listening_score,
    "Reading": item.reading_score,
    "Tổng Điểm": item.total_score,
    date: new Date(item.createdAt).toLocaleDateString('vi-VN')
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen" style={{ backgroundColor: '#F5F2F2' }}>

      <div className="mb-8 pb-4 flex justify-between items-end" style={{ borderBottom: '1px solid rgba(43,42,42,0.1)' }}>
        <div>
          <h1 className="text-3xl font-bold" style={{ color: '#2B2A2A' }}>Lịch sử Học tập</h1>
          <p className="mt-2" style={{ color: '#2B2A2A', opacity: 0.55 }}>Theo dõi tiến độ bứt phá điểm số TOEIC của bạn.</p>
        </div>
        <Link
          to="/exams"
          className="px-4 py-2 rounded-lg font-bold text-sm transition-all"
          style={{ backgroundColor: '#5A7ACD', color: '#ffffff' }}
        >
          Thi thử ngay
        </Link>
      </div>

      {historyData.length === 0 ? (
        <div className="rounded-xl p-12 text-center" style={{ backgroundColor: '#ffffff', border: '1px solid rgba(43,42,42,0.08)' }}>
          <div className="text-6xl mb-4">📊</div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: '#2B2A2A' }}>Chưa có dữ liệu phân tích</h2>
          <p style={{ color: '#2B2A2A', opacity: 0.5 }}>Bạn chưa hoàn thành bài thi nào. Hãy làm một bài test để hệ thống bắt đầu vẽ biểu đồ năng lực cho bạn.</p>
        </div>
      ) : (
        <>
          <div className="rounded-xl p-6 mb-6" style={{ backgroundColor: '#ffffff', border: '1px solid rgba(43,42,42,0.08)' }}>
            <h2 className="text-xl font-bold mb-6" style={{ color: '#2B2A2A' }}>Biểu đồ Tăng trưởng Điểm số</h2>
            <div className="w-full h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(43,42,42,0.07)" />
                  <XAxis dataKey="name" tick={{ fill: '#2B2A2A', opacity: 0.5, fontSize: 13 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 990]} tick={{ fill: '#2B2A2A', opacity: 0.5, fontSize: 13 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    labelFormatter={(label, payload) => payload?.[0]?.payload?.date || label}
                    contentStyle={{ borderRadius: '10px', border: '1px solid rgba(43,42,42,0.1)', color: '#2B2A2A', fontSize: '13px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '13px', color: '#2B2A2A' }} />
                  <Line type="monotone" dataKey="Tổng Điểm" stroke="#5A7ACD" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="Listening" stroke="#FEB05D" strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="Reading" stroke="rgba(43,42,42,0.3)" strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden" style={{ backgroundColor: '#ffffff', border: '1px solid rgba(43,42,42,0.08)' }}>
            <h2 className="text-xl font-bold p-6" style={{ color: '#2B2A2A', borderBottom: '1px solid rgba(43,42,42,0.08)' }}>
              Danh sách bài đã làm
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr style={{ backgroundColor: '#F5F2F2' }}>
                    {['Ngày thi', 'Tên đề', 'Listening', 'Reading', 'Tổng điểm', 'Hành động'].map((col, i) => (
                      <th
                        key={col}
                        className={`p-4 text-xs font-semibold uppercase tracking-wider ${i >= 2 ? 'text-center' : ''}`}
                        style={{ color: '#2B2A2A', opacity: 0.45 }}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...historyData].reverse().map((item, idx) => (
                    <tr
                      key={item._id}
                      className="transition-all"
                      style={{ borderTop: '1px solid rgba(43,42,42,0.06)' }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F5F2F2'}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <td className="p-4 text-sm" style={{ color: '#2B2A2A', opacity: 0.55 }}>
                        {new Date(item.createdAt).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}
                      </td>
                      <td className="p-4 text-sm font-medium" style={{ color: '#2B2A2A' }}>
                        {item.exam_id?.title || 'Đề thi tự do'}
                      </td>
                      <td className="p-4 text-center font-bold" style={{ color: '#FEB05D' }}>
                        {item.listening_score}
                      </td>
                      <td className="p-4 text-center font-bold" style={{ color: '#2B2A2A', opacity: 0.6 }}>
                        {item.reading_score}
                      </td>
                      <td className="p-4 text-center font-black text-lg" style={{ color: '#5A7ACD' }}>
                        {item.total_score}
                      </td>
                      <td className="p-4 text-center">
                        <Link
                          to={`/result/${item._id}`}
                          className="text-sm font-semibold transition-all"
                          style={{ color: '#5A7ACD' }}
                        >
                          Xem chi tiết →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default HistoryPage;