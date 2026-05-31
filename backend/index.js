const dotenv = require('dotenv');
const dns = require('dns');
const express = require('express');
const cors = require('cors');
const http = require('http');
const { WebSocketServer } = require('ws');
const mongoose = require('mongoose');
const usersRouter = require('./routes/Users');

dns.setServers(['1.1.1.1', '8.8.8.8']);

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/users', usersRouter);

const port = process.env.PORT || 3000;
const host = process.env.HOST || '0.0.0.0';
const uri = process.env.MONGO_URI;

if (!uri) {
  throw new Error('MONGO_URI is not defined in backend/.env');
}

const server = http.createServer(app);
const wss = new WebSocketServer({ server });
app.locals.wss = wss;
const activeSocketUsers = new Map();

wss.on('connection', (socket) => {
  console.log('WebSocket client connected');
  socket.send(JSON.stringify({ type: 'welcome', message: 'Connected to backend websocket' }));

  socket.on('message', (message) => {
    try {
      const data = JSON.parse(message.toString());
      
      if (data.type === 'cursorMove') {
        // Broadcast cursor position to all clients
        wss.clients.forEach((client) => {
          if (client.readyState === 1) {
            client.send(JSON.stringify({
              type: 'cursorMove',
              userId: data.userId,
              username: data.username,
              x: data.x,
              y: data.y,
              color: data.color,
            }));
          }
        });
      } else if (data.type === 'userJoined') {
        activeSocketUsers.set(socket, {
          userId: data.userId,
          username: data.username,
          color: data.color,
        });

        // Notify all clients of new user
        wss.clients.forEach((client) => {
          if (client.readyState === 1) {
            client.send(JSON.stringify({
              type: 'userJoined',
              userId: data.userId,
              username: data.username,
              color: data.color,
              message: `${data.username} joined the collaboration`,
            }));
          }
        });
      } else {
        console.log('Received ws message:', message.toString());
        socket.send(JSON.stringify({ type: 'echo', message: message.toString() }));
      }
    } catch (error) {
      console.error('Error parsing WebSocket message:', error);
    }
  });

  socket.on('close', () => {
    const activeUser = activeSocketUsers.get(socket);
    if (activeUser) {
      activeSocketUsers.delete(socket);
      wss.clients.forEach((client) => {
        if (client.readyState === 1) {
          client.send(JSON.stringify({
            type: 'userLeft',
            userId: activeUser.userId,
            username: activeUser.username,
            message: `${activeUser.username} left the collaboration`,
          }));
        }
      });
    }
    console.log('WebSocket client disconnected');
  });
});

mongoose.connect(uri)
  .then(() => {
    console.log('MongoDB connected');

    server.listen(port, host, () => {
      console.log(`Server is running on http://${host}:${port}`);
      console.log('WebSocket server is running');
    });
  })
  .catch(err => console.error('MongoDB connection error:', err));