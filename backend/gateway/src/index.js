import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();
const PORT = process.env.PORT || 8080;

const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:3001';
const PROPERTY_SERVICE_URL = process.env.PROPERTY_SERVICE_URL || 'http://localhost:3002';
const BOOKING_SERVICE_URL = process.env.BOOKING_SERVICE_URL || 'http://localhost:3003';

app.use(cors());
app.use(morgan('dev'));

app.get('/health', (_, res) => {
  res.json({ gateway: 'ok', timestamp: Date.now() });
});

app.use('/api/users', createProxyMiddleware({ target: USER_SERVICE_URL, changeOrigin: true }));
app.use('/api/properties', createProxyMiddleware({ target: PROPERTY_SERVICE_URL, changeOrigin: true }));
app.use('/api/bookings', createProxyMiddleware({ target: BOOKING_SERVICE_URL, changeOrigin: true }));

app.listen(PORT, () => {
  console.log(`Gateway running at http://localhost:${PORT}`);
});
