import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './services/firebase';
import useAuthStore from './store/authStore';

import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home/Home';
import ExamList from './pages/ExamList/ExamList';
import TakeExam from './pages/TakeExam/TakeExam';
import Result from './pages/Result/Result';
import HistoryPage from './pages/History/History';
import Login from './pages/Login/Login';
import AdminDashboard from './pages/Admin/AdminDashboard';

import api from './services/api';

function App() {
  const { setAuth, logout } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const token = await user.getIdToken();
          useAuthStore.setState({ token }); 
          
          const res = await api.post('/auth/sync');
          const dbUser = res.data;

          setAuth({
            uid: dbUser.uid,
            name: dbUser.name,
            email: dbUser.email,
            photo: dbUser.photo,
            role: dbUser.role 
          }, token);
        } catch (error) {
          console.error("Lỗi phục hồi phiên đăng nhập:", error);
          logout();
        }
      } else {
        logout();
      }
    });

    return () => unsubscribe();
  }, [setAuth, logout]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="exams" element={<ExamList />} />
          <Route path="exam/:id" element={<TakeExam />} />
          <Route path="result/:id" element={<Result />} />
          <Route path="history" element={<HistoryPage />} />
        </Route>

        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;