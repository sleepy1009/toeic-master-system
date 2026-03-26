import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';
import { toast, confirmModal } from '../../utils/swal';

const AdminDashboard = () => {
  const { user, isAuthenticated, isAuthReady } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('users');
  
  const [users, setUsers] = useState([]);
  const [exams, setExams] = useState([]);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!isAuthReady) return;

    if (!isAuthenticated || user?.role !== 'admin') {
      alert("Truy cập bị từ chối. Khu vực dành riêng cho Quản trị viên.");
      navigate('/');
    } else {
      fetchData();
    }
  }, [isAuthenticated, user, isAuthReady, activeTab]);

  if (!isAuthReady) return <div className="flex h-screen items-center justify-center font-bold">Đang xác thực quyền...</div>;

  const fetchData = async () => {
    try {
      if (activeTab === 'users') {
        const res = await api.get('/admin/users');
        setUsers(res.data);
      } else {
        const res = await api.get('/admin/exams'); 
        setExams(res.data);
      }
    } catch (error) {
      console.error("Lỗi tải dữ liệu Admin:", error);
    }
  };

  const handleToggleBan = async (uid) => {
    const result = await confirmModal.fire({
      title: 'Thay đổi trạng thái?',
      text: "Bạn có chắc muốn Khóa / Mở khóa tài khoản này?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Xác nhận',
      cancelButtonText: 'Hủy'
    });

    if (result.isConfirmed) {
      try {
        await api.put(`/admin/users/${uid}/toggle-ban`);
        toast.fire({ icon: 'success', title: 'Cập nhật trạng thái thành công!' });
        fetchData(); 
      } catch (error) {
        toast.fire({ icon: 'error', title: 'Lỗi khi thay đổi trạng thái User.' });
      }
    }
  };

  const handleToggleExamStatus = async (examId) => {
    try {
      await api.put(`/admin/exams/${examId}/toggle-status`);
      fetchData();
    } catch (error) {
      alert("Lỗi khi thay đổi trạng thái Đề thi.");
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const jsonData = JSON.parse(event.target.result);
        await api.post('/admin/exams/import', jsonData);
        
        toast.fire({ icon: 'success', title: 'Import Đề thi thành công!' });
        fetchData();
      } catch (error) {
        console.error(error);
        toast.fire({ icon: 'error', title: 'File JSON không đúng cấu trúc hoặc API từ chối.' });
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <div className="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-20 shrink-0">
        <div className="h-16 flex items-center justify-center border-b border-slate-700">
          <h1 className="text-xl font-bold tracking-widest uppercase">Admin Panel</h1>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-2">
            <button 
              onClick={() => setActiveTab('users')}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${activeTab === 'users' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              Quản lý Người dùng
            </button>
            <button 
              onClick={() => setActiveTab('exams')}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${activeTab === 'exams' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              Quản lý Đề thi
            </button>
          </nav>
        </div>
        <div className="p-4 border-t border-slate-700 text-sm text-slate-400 text-center">
          TOEIC Master Admin v1.0
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-8 z-10 shrink-0">
          <h2 className="text-xl font-bold text-gray-800">
            {activeTab === 'users' ? 'Danh sách Tài khoản' : 'Kho Đề thi hệ thống'}
          </h2>
          <div className="flex items-center space-x-3">
            <span className="text-sm font-semibold text-gray-600">Xin chào, {user?.name}</span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          
          {activeTab === 'users' && (
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b text-gray-500 text-sm uppercase">
                    <th className="p-4 font-semibold">Tên / Email</th>
                    <th className="p-4 font-semibold text-center">Phân quyền</th>
                    <th className="p-4 font-semibold text-center">Trạng thái</th>
                    <th className="p-4 font-semibold text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map(u => (
                    <tr key={u.uid} className="hover:bg-gray-50">
                      <td className="p-4">
                        <div className="font-bold text-gray-900">{u.name || 'User ẩn danh'}</div>
                        <div className="text-sm text-gray-500">{u.email}</div>
                      </td>
                      <td className="p-4 text-center">
                        <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${u.is_banned ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                          {u.is_banned ? 'Bị khóa' : 'Hoạt động'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        {user.uid !== u.uid && (
                          <button 
                            onClick={() => handleToggleBan(u.uid)}
                            className={`px-4 py-2 rounded font-bold text-xs text-white transition ${u.is_banned ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
                          >
                            {u.is_banned ? 'Mở khóa' : 'Khóa (Ban)'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'exams' && (
            <div>
              <div className="mb-6 flex justify-end">
                <input type="file" accept=".json" ref={fileInputRef} onChange={handleFileUpload} className="hidden" id="json-upload" />
                <label 
                  htmlFor="json-upload" 
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold shadow-md hover:bg-blue-700 cursor-pointer transition flex items-center"
                >
                  <span className="mr-2"></span> Thêm Đề thi (JSON)
                </label>
              </div>

              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b text-gray-500 text-sm uppercase">
                      <th className="p-4 font-semibold">Tên đề thi</th>
                      <th className="p-4 font-semibold text-center">Số câu</th>
                      <th className="p-4 font-semibold text-center">Trạng thái</th>
                      <th className="p-4 font-semibold text-right">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {exams.map(exam => (
                      <tr key={exam._id} className="hover:bg-gray-50">
                        <td className="p-4">
                          <div className="font-bold text-gray-900">{exam.title}</div>
                          <div className="text-sm text-gray-500 line-clamp-1">{exam.description}</div>
                        </td>
                        <td className="p-4 text-center font-mono text-gray-600">{exam.total_questions}</td>
                        <td className="p-4 text-center">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${exam.is_active ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-500'}`}>
                            {exam.is_active ? 'Công khai' : 'Đang Ẩn'}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button 
                            onClick={() => handleToggleExamStatus(exam._id)}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded font-bold text-xs hover:bg-gray-200 border border-gray-300 transition"
                          >
                            {exam.is_active ? 'Ẩn đề này' : 'Hiển thị'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;