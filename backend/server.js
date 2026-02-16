import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// 1. Load environment variables FIRST
dotenv.config(); 

import connectDB from './config/db.js';

// 2. Import your routes correctly
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();

// 3. Connect to Database after loading .env
connectDB();

app.use(cors());
app.use(express.json());

// 4. Use your Route files instead of calling app.post directly here
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));