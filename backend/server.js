import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import dotenv from 'dotenv';
import pool from './config/db.js';

// route imports
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/users.routes.js';
import mpRoutes from './routes/mp.routes.js';
import postsRoutes from './routes/posts.routes.js';
import commentsRoutes from './routes/comments.routes.js';
import messagesRoutes from './routes/messages.routes.js';
import projectsRoutes from './routes/projects.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';
import notificationsRoutes from './routes/notifications.routes.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CLIENT_URL || '*',
    methods: ['GET', 'POST'],
  },
});

// middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// routes prefix
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/mp-profiles', mpRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/comments', commentsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/notifications', notificationsRoutes);

// basic healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// socket.io events
io.on('connection', (socket) => {
  console.log('socket connected:', socket.id);

  socket.on('send_message', (data) => {
    // broadcast message to recipient room
    if (data.room) {
      io.to(data.room).emit('receive_message', data);
    }
  });

  socket.on('join_room', (room) => {
    socket.join(room);
  });

  socket.on('typing', (info) => {
    if (info.room) {
      socket.to(info.room).emit('typing', info);
    }
  });

  socket.on('disconnect', () => {
    console.log('socket disconnected', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`NCMP backend listening on port ${PORT}`);
});
