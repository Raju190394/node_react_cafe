// server.js - Entry point for the Online Café backend
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic health check route
app.get('/', (req, res) => {
  res.send('Online Café Backend is running');
});

const db = require('./src/models');

// Sync database
db.sequelize.sync({ alter: true }).then(() => {
  console.log('Database synced successfully.');
}).catch((err) => {
  console.error('Failed to sync database:', err);
});

// Routes
app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/categories', require('./src/routes/category.routes'));
app.use('/api/menu', require('./src/routes/menu.routes'));
app.use('/api/orders', require('./src/routes/order.routes'));
app.use('/api/users', require('./src/routes/user.routes'));

// Serve uploads
app.use('/uploads', express.static('uploads'));

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
