const db = require('../models');
const User = db.User;

const findAll = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] }
        });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const toggleBlock = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({ message: `User with id=${id} not found.` });
        }

        if (user.role === 'admin') {
            return res.status(400).json({ message: 'Cannot block an admin!' });
        }

        user.isBlocked = !user.isBlocked;
        await user.save();

        res.status(200).json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'} successfully.` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    findAll,
    toggleBlock
};
