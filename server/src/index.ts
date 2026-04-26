import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';

import authRoutes from './routes/auth';
import vendorRoutes from './routes/vendors';
import productRoutes from './routes/products';
import orderRoutes from './routes/orders';
import reviewRoutes from './routes/reviews';
import messageRoutes from './routes/messages';
import adRoutes from './routes/ads';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true },
});

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/conversations', messageRoutes);
app.use('/api/ads', adRoutes);

app.get('/api/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

// Socket.io real-time events
io.on('connection', (socket) => {
  socket.on('chat:join', ({ conversationId }: { conversationId: string }) => {
    socket.join(conversationId);
  });

  socket.on('chat:send', (data: { conversationId: string; senderId: string; message: string; timestamp: string }) => {
    io.to(data.conversationId).emit('chat:receive', data);
  });

  socket.on('chat:typing', (data: { conversationId: string; userId: string; isTyping: boolean }) => {
    socket.to(data.conversationId).emit('chat:typing', data);
  });

  socket.on('vendor:online', (data: { vendorId: string; isOnline: boolean }) => {
    io.emit('vendor:online', data);
  });

  socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`VendorSphere server running on port ${PORT}`);
});

export { io };
