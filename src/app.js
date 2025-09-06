const express = require('express');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');

// Load environment variables
dotenv.config();

const { testConnection, sequelize } = require('./config/database');
const swaggerSpec = require('./docs/swagger');
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const lecturerRoutes = require('./routes/lecturerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middleware
app.use(express.json());

// API routes
app.use('/api/auth', authRoutes);
app.use('/api', studentRoutes);
app.use('/api', lecturerRoutes);
app.use('/api', adminRoutes);

// Swagger documentation
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server after testing the database connection
(async () => {
  await testConnection();
  // Automatically sync models to the database in development environment
  if (process.env.NODE_ENV !== 'production') {
    await sequelize.sync();
  }
  const port = process.env.APP_PORT || 3000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
})();

module.exports = app;