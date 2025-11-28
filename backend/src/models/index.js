const sequelize = require('../config/db.config');
const User = require('./user.model');
const Category = require('./category.model');
const MenuItem = require('./menuItem.model');
const Order = require('./order.model');
const OrderItem = require('./orderItem.model');

// Associations

// Category <-> MenuItem
Category.hasMany(MenuItem, { foreignKey: 'categoryId', as: 'menuItems' });
MenuItem.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

// User <-> Order
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Order <-> OrderItem
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// MenuItem <-> OrderItem
MenuItem.hasMany(OrderItem, { foreignKey: 'menuItemId' });
OrderItem.belongsTo(MenuItem, { foreignKey: 'menuItemId', as: 'menuItem' });

const db = {
    sequelize,
    User,
    Category,
    MenuItem,
    Order,
    OrderItem
};

module.exports = db;
