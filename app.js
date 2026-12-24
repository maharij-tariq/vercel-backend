import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectionDB from './config/db.js';
import router from './router/route.js';
import productRoute from './router/productRoute.js';
import cartRouter from './router/cartRouter.js';
import AddressRouter from './router/AddressRouter.js';
import adminRoutes from './router/adminRoute.js';
import OrderRoute from './router/orderRouter.js';

import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
const allowedOrigins = [
  'http://localhost:5173',
  'https://vercel-fronted-pi.vercel.app',
  process.env.CLIENT_URL,
].filter(Boolean);


// Middleware
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

app.use(cookieParser());
app.use(express.json());

app.set('trust proxy', 1);

// Routes
app.use('/', router);
app.use('/api/product', productRoute);
app.use('/cart', cartRouter);
app.use('/address', AddressRouter);
app.use('/admin', adminRoutes);
app.use('/order', OrderRoute);

// Start server after database connection
const startServer = async () => {
  try {
    await connectionDB();

    console.log('MongoDB Atlas Connected Successfully');

    if (process.env.NODE_ENV !== 'production') {
      const PORT = process.env.PORT || 5005;

      app.listen(PORT, () => {
        console.log(`Server is listening on ${PORT}`);
      });
    }

  } catch (error) {
    console.error('Database connection failed:', error.message);
       if (!process.env.VERCEL) {
      process.exit(1);
    }
  }
};

startServer();

export default app;
