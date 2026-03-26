import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import { auth } from '../../services/firebase';
import { signOut } from 'firebase/auth';
import { toast, confirmModal } from '../../utils/swal';

const LOGO_ICON = '/images/myicon.png';

const Header = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await confirmModal.fire({
      title: 'Đăng xuất?',
      text: "Bạn có chắc chắn muốn thoát khỏi hệ thống?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Đăng xuất',
      cancelButtonText: 'Hủy'
    });

    if (result.isConfirmed) {
      try {
        await signOut(auth);
        logout();
        toast.fire({ icon: 'success', title: 'Đã đăng xuất thành công!' });
        navigate('/');
      } catch (error) {
        console.error("Lỗi đăng xuất:", error);
        toast.fire({ icon: 'error', title: 'Có lỗi xảy ra khi đăng xuất.' });
      }
    }
  };

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{ backgroundColor: 'rgba(245,242,242,0.92)', borderBottom: '1px solid rgba(43,42,42,0.08)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18" style={{ height: '68px' }}>

          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2.5 mr-12">
              <img src={LOGO_ICON} alt="Logo" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
              <span style={{ fontSize: '17px', fontWeight: '700', color: '#2B2A2A', letterSpacing: '-0.01em' }}>
                Toeic<span style={{ color: '#5A7ACD' }}>Master</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-7">
              <Link to="/" className="text-sm font-semibold transition-colors" style={{ color: '#2B2A2A', opacity: 0.6 }}
                onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.color = '#5A7ACD'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = 0.6; e.currentTarget.style.color = '#2B2A2A'; }}
              >Trang chủ</Link>
              <Link to="/exams" className="text-sm font-semibold transition-colors" style={{ color: '#2B2A2A', opacity: 0.6 }}
                onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.color = '#5A7ACD'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = 0.6; e.currentTarget.style.color = '#2B2A2A'; }}
              >Thư viện đề</Link>
              {isAuthenticated && (
                <Link to="/history" className="text-sm font-semibold transition-colors" style={{ color: '#2B2A2A', opacity: 0.6 }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.color = '#5A7ACD'; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = 0.6; e.currentTarget.style.color = '#2B2A2A'; }}
                >Lịch sử học tập</Link>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-5">
            {isAuthenticated && user?.role === 'admin' && (
              <Link
                to="/admin"
                className="hidden lg:block text-xs font-semibold uppercase tracking-wider transition-colors"
                style={{ color: '#FEB05D' }}
              >
                Admin Panel
              </Link>
            )}

            {isAuthenticated && user ? (
              <div
                className="flex items-center gap-3 py-1.5 px-3 rounded-full"
                style={{ backgroundColor: '#ffffff', border: '1px solid rgba(43,42,42,0.1)' }}
              >
                {user.photo ? (
                  <img src={user.photo} alt="Avatar" className="w-8 h-8 rounded-full object-cover" style={{ outline: '2px solid rgba(90,122,205,0.2)' }} />
                ) : (
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ backgroundColor: 'rgba(90,122,205,0.12)', color: '#5A7ACD' }}>
                    {user.name?.charAt(0) || 'U'}
                  </div>
                )}
                <span className="text-sm font-semibold hidden sm:block max-w-[120px] truncate" style={{ color: '#2B2A2A' }}>
                  {user.name}
                </span>
                <div style={{ width: '1px', height: '16px', backgroundColor: 'rgba(43,42,42,0.12)' }} />
                <button
                  onClick={handleLogout}
                  className="text-sm font-semibold pr-1 transition-colors"
                  style={{ color: '#2B2A2A', opacity: 0.45 }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.color = '#e05252'; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = 0.45; e.currentTarget.style.color = '#2B2A2A'; }}
                >
                  Thoát
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-sm font-bold px-5 py-2.5 rounded-full transition-all"
                style={{ backgroundColor: '#5A7ACD', color: '#ffffff', boxShadow: '0 4px 12px rgba(90,122,205,0.25)' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#4a6abf'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#5A7ACD'; }}
              >
                Đăng nhập
              </Link>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;