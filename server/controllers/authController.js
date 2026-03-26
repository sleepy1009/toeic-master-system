const User = require('../models/User');

exports.syncUser = async (req, res) => {
    try {
        const { uid, email, name, picture } = req.user;

        let user = await User.findOne({ uid });

        if (!user) {
            user = new User({
                uid,
                email,
                name: name || '',
                photo: picture || '',
                role: 'user', 
                is_banned: false
            });
            await user.save();
        } else {
            user.name = name || user.name;
            user.photo = picture || user.photo;
            await user.save();
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};