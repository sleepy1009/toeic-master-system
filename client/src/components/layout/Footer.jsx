const Footer = () => {
  return (
    <footer className="bg-[#25343F] pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <span className="text-2xl font-extrabold tracking-tight text-white">
              TOEIC<span className="text-white">Master</span>
            </span>
            <p className="text-slate-400 mt-2 max-w-sm">
              Hệ thống đánh giá năng lực tiếng Anh chuẩn hóa.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors font-medium">Giới thiệu</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors font-medium">Bảo mật</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors font-medium">Điều khoản</a>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm font-medium">
            © {new Date().getFullYear()} TOEIC Master System. All rights reserved.
          </p>
          <p className="text-slate-600 text-sm mt-2 md:mt-0">
            Designed for minimal latency and maximum performance.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;