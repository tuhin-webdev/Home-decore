import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import authRoutes from './routes/authRoutes.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB Atlas
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/auth', authRoutes);

// Health Check / Root Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Home-decore Luxury Furniture Backend API',
    database: 'MongoDB Atlas Connected',
    storage: 'Cloudinary Connected',
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.send('🛋️ Home-decore Luxury Furniture Backend API is running!');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=============================================`);
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📦 MongoDB Database: home_decore`);
  console.log(`☁️ Cloudinary Storage: ${process.env.CLOUDINARY_CLOUD_NAME}`);
  console.log(`=============================================`);
});

