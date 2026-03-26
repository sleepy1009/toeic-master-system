const User = require('../models/User');

const verifyAdmin = async (req, res, next) => {
  try {
    const user = await User.findOne({ uid: req.user.uid });
    
    if (!user) {
      return res.status(404).json({ message: 'Tài khoản không tồn tại trong hệ thống' });
    }
    if (user.is_banned) {
      return res.status(403).json({ message: 'Tài khoản của bạn đã bị khóa' });
    }
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Từ chối truy cập. Yêu cầu quyền Quản trị viên' });
    }
    
    next(); 
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = verifyAdmin;