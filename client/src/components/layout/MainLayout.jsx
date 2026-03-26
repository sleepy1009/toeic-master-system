import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const MainLayout = () => {
  const location = useLocation();
  const isExamPage = location.pathname.startsWith('/exam/');

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {!isExamPage && <Header />}
      
      <main className="flex-grow">
        <Outlet />
      </main>
      
      {!isExamPage && <Footer />}
    </div>
  );
};

export default MainLayout;