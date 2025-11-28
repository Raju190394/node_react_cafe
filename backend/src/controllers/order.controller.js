const db = require('../models');
const Order = db.Order;
const OrderItem = db.OrderItem;
const MenuItem = db.MenuItem;
const User = db.User;

const create = async (req, res) => {
    const t = await db.sequelize.transaction();
    try {
        const { items } = req.body; // items: [{ menuItemId, quantity }]
        const userId = req.userId;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'Order must contain at least one item!' });
        }

        let totalAmount = 0;
        const orderItemsData = [];

        // Calculate total and prepare order items
        for (const item of items) {
            const menuItem = await MenuItem.findByPk(item.menuItemId);
            if (!menuItem) {
                await t.rollback();
                return res.status(404).json({ message: `MenuItem with id=${item.menuItemId} not found!` });
            }
            const itemTotal = parseFloat(menuItem.price) * item.quantity;
            totalAmount += itemTotal;

            orderItemsData.push({
                menuItemId: item.menuItemId,
                quantity: item.quantity,
                price: menuItem.price
            });
        }

        // Create Order
        const order = await Order.create({
            userId,
            totalAmount,
            status: 'placed'
        }, { transaction: t });

        // Create OrderItems
        for (const data of orderItemsData) {
            await OrderItem.create({
                orderId: order.id,
                ...data
            }, { transaction: t });
        }

        await t.commit();
        res.status(201).json({ message: 'Order placed successfully!', orderId: order.id });
    } catch (error) {
        await t.rollback();
        res.status(500).json({ message: error.message });
    }
};

const findAll = async (req, res) => {
    try {
        const { role, userId } = req;
        let whereCondition = {};

        if (role === 'customer') {
            whereCondition.userId = userId;
        }

        const orders = await Order.findAll({
            where: whereCondition,
            include: [
                { model: User, as: 'user', attributes: ['name', 'email'] },
                {
                    model: OrderItem,
                    as: 'items',
                    include: [{ model: MenuItem, as: 'menuItem', attributes: ['name', 'price'] }]
                }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const findOne = async (req, res) => {
    try {
        const id = req.params.id;
        const { role, userId } = req;

        const order = await Order.findByPk(id, {
            include: [
                { model: User, as: 'user', attributes: ['name', 'email'] },
                {
                    model: OrderItem,
                    as: 'items',
                    include: [{ model: MenuItem, as: 'menuItem', attributes: ['name', 'price'] }]
                }
            ]
        });

        if (!order) {
            return res.status(404).json({ message: `Order with id=${id} not found.` });
        }

        if (role === 'customer' && order.userId !== userId) {
            return res.status(403).json({ message: 'Access denied!' });
        }

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { status } = req.body;

        if (!['placed', 'preparing', 'ready', 'delivered'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status value!' });
        }

        const [num] = await Order.update({ status }, { where: { id: id } });

        if (num == 1) {
            res.status(200).json({ message: 'Order status updated successfully.' });
        } else {
            res.status(400).json({ message: `Cannot update Order with id=${id}.` });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    create,
    findAll,
    findOne,
    updateStatus
};
