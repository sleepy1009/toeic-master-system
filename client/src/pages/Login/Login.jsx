import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../../services/firebase';
import useAuthStore from '../../store/authStore';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { toast } from '../../utils/swal';
import { useState } from 'react';

const BG_IMAGE = 'images/bg_001.png';

const Login = () => {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();

      setAuth({ uid: result.user.uid }, token);

      const res = await api.post('/auth/sync');
      const dbUser = res.data;

      if (dbUser.is_banned) {
        toast.fire({ icon: 'error', title: 'Tài khoản của bạn đã bị khóa khỏi hệ thống!' });
        useAuthStore.getState().logout();
        return;
      }

      setAuth({
        uid: dbUser.uid,
        name: dbUser.name,
        email: dbUser.email,
        photo: dbUser.photo,
        role: dbUser.role
      }, token);

      toast.fire({ icon: 'success', title: `Chào mừng ${dbUser.name} trở lại!` });
      navigate('/exams');
    } catch (error) {
      console.error("Lỗi đăng nhập:", error);
      toast.fire({ icon: 'error', title: 'Đăng nhập thất bại. Vui lòng thử lại!' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/images/bg_001.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '32px'
      }}
    >
      <div
        className="flex w-full overflow-hidden"
        style={{
          maxWidth: '960px',
          height: '580px',
          borderRadius: '24px',
          boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <div
          style={{
            width: '55%',
            flexShrink: 0,
            backgroundImage: `url(${BG_IMAGE})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        <div
          className="flex flex-col justify-between flex-1"
          style={{ backgroundColor: '#F5F2F2', padding: '44px 52px' }}
        >
          <div className="flex items-center gap-2.5">
            <div style={{
              width: '30px', height: '30px',
              backgroundColor: '#5A7ACD',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{ color: '#fff', fontWeight: '700', fontSize: '15px' }}>T</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#2B2A2A' }}>TOEIC Master</span>
          </div>

          <div>
            <h2 style={{ fontSize: '26px', fontWeight: '700', color: '#2B2A2A', marginBottom: '10px' }}>
              Đăng nhập
            </h2>
            <p style={{ fontSize: '13.5px', color: '#2B2A2A', opacity: 0.5, lineHeight: '1.65', marginBottom: '32px' }}>
              Đăng nhập để lưu trữ tiến trình làm bài, xem lại lịch sử thi và theo dõi điểm số của bạn theo thời gian.
            </p>

            <button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 transition-all"
              style={{
                padding: '13px 20px',
                backgroundColor: '#ffffff',
                border: '1.5px solid rgba(43,42,42,0.14)',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#2B2A2A',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                opacity: isLoading ? 0.6 : 1,
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              }}
              onMouseEnter={e => {
                if (!isLoading) {
                  e.currentTarget.style.borderColor = '#5A7ACD';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(90,122,205,0.12)';
                }
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(43,42,42,0.14)';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)';
              }}
            >
              {isLoading ? (
                <div style={{
                  width: '18px', height: '18px',
                  border: '2px solid rgba(43,42,42,0.15)',
                  borderTopColor: '#5A7ACD',
                  borderRadius: '50%',
                  animation: 'spin 0.7s linear infinite',
                  flexShrink: 0,
                }} />
              ) : (
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  style={{ width: '18px', height: '18px', flexShrink: 0 }}
                />
              )}
              <span>{isLoading ? 'Đang đăng nhập...' : 'Tiếp tục với Google'}</span>
            </button>

            <p style={{ marginTop: '14px', fontSize: '12px', color: '#2B2A2A', opacity: 0.35, textAlign: 'center' }}>
              Không cần tạo tài khoản riêng
            </p>
          </div>

          <p style={{ fontSize: '12px', color: '#2B2A2A', opacity: 0.3 }}>
            © 2025 TOEIC Master
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Login;