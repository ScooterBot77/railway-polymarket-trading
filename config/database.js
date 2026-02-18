// Database configuration template
// Uncomment and modify based on your database needs

// const { Pool } = require('pg');
// const mysql = require('mysql2/promise');
// const mongoose = require('mongoose');

// PostgreSQL configuration
// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
// });

// MySQL configuration  
// const mysqlConfig = {
//   host: process.env.DB_HOST || 'localhost',
//   user: process.env.DB_USER || 'root',
//   password: process.env.DB_PASSWORD || '',
//   database: process.env.DB_NAME || 'railway_app',
//   ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
// };

// MongoDB configuration
// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/railway_app', {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });
//     console.log('MongoDB connected successfully');
//   } catch (error) {
//     console.error('MongoDB connection error:', error);
//     process.exit(1);
//   }
// };

// module.exports = {
//   // PostgreSQL
//   // pool,
//   
//   // MySQL
//   // mysqlConfig,
//   
//   // MongoDB
//   // connectDB,
// };