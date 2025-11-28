const db = require('../models');
const Category = db.Category;

const create = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'Content can not be empty!' });
        }

        const category = await Category.create({ name });
        res.status(201).json(category);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const findAll = async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const findOne = async (req, res) => {
    try {
        const id = req.params.id;
        const category = await Category.findByPk(id);

        if (category) {
            res.status(200).json(category);
        } else {
            res.status(404).json({ message: `Cannot find Category with id=${id}.` });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const update = async (req, res) => {
    try {
        const id = req.params.id;
        const [num] = await Category.update(req.body, { where: { id: id } });

        if (num == 1) {
            res.status(200).json({ message: 'Category was updated successfully.' });
        } else {
            res.status(400).json({ message: `Cannot update Category with id=${id}. Maybe Category was not found or req.body is empty!` });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const id = req.params.id;
        const num = await Category.destroy({ where: { id: id } });

        if (num == 1) {
            res.status(200).json({ message: 'Category was deleted successfully!' });
        } else {
            res.status(400).json({ message: `Cannot delete Category with id=${id}. Maybe Category was not found!` });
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
    delete: deleteCategory
};
