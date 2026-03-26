import { Link } from 'react-router-dom';
import { MonitorPlay, Zap, LineChart } from 'lucide-react';

const Home = () => {
  return (
    <div className="overflow-hidden">
      <section className="relative pt-24 pb-24" style={{ background: 'linear-gradient(to bottom, #F5F2F2, #ffffff, #F5F2F2)' }}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h1 className="text-5xl md:text-5xl font-extrabold mb-8 tracking-tight leading-tight" style={{ color: '#2B2A2A' }}>
            Luyện thi thông minh <br className="hidden md:block" />
            <span style={{
              backgroundImage: 'linear-gradient(to right, #5A7ACD, #464a62)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              rinh trọn mục tiêu 800+ TOEIC.
            </span>
          </h1>

          <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed" style={{ color: '#2B2A2A', opacity: 0.7 }}>
            Hệ thống thi thử và phân tích năng lực chuyên sâu. Biết rõ bạn đang ở đâu, bạn hổng kiến thức nào và bạn cần làm gì để đạt mục tiêu.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/exams"
              className="text-white px-10 py-4 rounded-full text-lg font-bold transition-all transform hover:-translate-y-1 flex items-center"
              style={{ backgroundColor: '#5A7ACD', boxShadow: '0 10px 25px rgba(90,122,205,0.3)' }}
            >
              Bắt đầu ngay
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 relative" style={{ backgroundColor: '#F5F2F2' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold" style={{ color: '#2B2A2A' }}>Tại sao chọn TOEIC Master?</h2>
            <p className="mt-4" style={{ color: '#2B2A2A', opacity: 0.6 }}>
              Công nghệ hiện đại phục vụ cho một mục tiêu duy nhất: Tăng điểm số của bạn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div
              className="p-8 rounded-2xl border shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              style={{ backgroundColor: '#ffffff', borderColor: '#e8e4e4' }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: 'rgba(90,122,205,0.12)' }}
              >
                <MonitorPlay className="w-7 h-7" style={{ color: '#5A7ACD' }} />
              </div>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#2B2A2A' }}>Giao diện thực chiến</h3>
              <p className="leading-relaxed" style={{ color: '#2B2A2A', opacity: 0.7 }}>
                Thiết kế chia đôi màn hình chống mỏi mắt cho Part 7. Audio Player khóa tua ngược ép bạn vào kỷ luật phòng thi thật.
              </p>
            </div>

            <div
              className="p-8 rounded-2xl border shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              style={{ backgroundColor: '#ffffff', borderColor: '#e8e4e4' }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: 'rgba(254,176,93,0.15)' }}
              >
                <Zap className="w-7 h-7" style={{ color: '#FEB05D' }} />
              </div>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#2B2A2A' }}>Chấm điểm tức thì</h3>
              <p className="leading-relaxed" style={{ color: '#2B2A2A', opacity: 0.7 }}>
                Thuật toán quy đổi điểm chuẩn xác. Trả kết quả Reading & Listening ngay khi nộp bài kèm đáp án chi tiết, không có độ trễ.
              </p>
            </div>

            <div
              className="p-8 rounded-2xl border shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              style={{ backgroundColor: '#ffffff', borderColor: '#e8e4e4' }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: 'rgba(254,176,93,0.15)' }}
              >
                <LineChart className="w-7 h-7" style={{ color: '#FEB05D' }} />
              </div>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#2B2A2A' }}>Phân tích lỗ hổng</h3>
              <p className="leading-relaxed" style={{ color: '#2B2A2A', opacity: 0.7 }}>
                Biểu đồ Radar trực quan hóa tỷ lệ đúng sai theo từng kỹ năng. Nhận diện ngay bạn mạnh/yếu ở part nào.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;