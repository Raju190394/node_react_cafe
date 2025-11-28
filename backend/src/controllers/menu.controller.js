const db = require('../models');
const MenuItem = db.MenuItem;
const Category = db.Category;

const create = async (req, res) => {
    try {
        const { name, description, price, categoryId } = req.body;
        const imagePath = req.file ? req.file.path : null;

        if (!name || !price || !categoryId) {
            return res.status(400).json({ message: 'Name, price, and category are required!' });
        }

        const menuItem = await MenuItem.create({
            name,
            description,
            price,
            imagePath,
            categoryId
        });

        res.status(201).json(menuItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const findAll = async (req, res) => {
    try {
        const menuItems = await MenuItem.findAll({
            include: [{ model: Category, as: 'category' }]
        });
        res.status(200).json(menuItems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const findOne = async (req, res) => {
    try {
        const id = req.params.id;
        const menuItem = await MenuItem.findByPk(id, {
            include: [{ model: Category, as: 'category' }]
        });

        if (menuItem) {
            res.status(200).json(menuItem);
        } else {
            res.status(404).json({ message: `Cannot find MenuItem with id=${id}.` });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const update = async (req, res) => {
    try {
        const id = req.params.id;
        const updateData = { ...req.body };
        if (req.file) {
            updateData.imagePath = req.file.path;
        }

        const [num] = await MenuItem.update(updateData, { where: { id: id } });

        if (num == 1) {
            res.status(200).json({ message: 'MenuItem was updated successfully.' });
        } else {
            res.status(400).json({ message: `Cannot update MenuItem with id=${id}. Maybe MenuItem was not found or req.body is empty!` });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteMenuItem = async (req, res) => {
    try {
        const id = req.params.id;
        const num = await MenuItem.destroy({ where: { id: id } });

        if (num == 1) {
            res.status(200).json({ message: 'MenuItem was deleted successfully!' });
        } else {
            res.status(400).json({ message: `Cannot delete MenuItem with id=${id}. Maybe MenuItem was not found!` });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    create,
    findAll,
    findOne,
    update,
    delete: deleteMenuItem
};
