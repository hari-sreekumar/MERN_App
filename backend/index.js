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
const uri = process.env.MONGO_URI;

if (!uri) {
  throw new Error('MONGO_URI is not defined in backend/.env');
}

const server = http.createServer(app);
const wss = new WebSocketServer({ server });
app.locals.wss = wss;

wss.on('connection', (socket) => {
  console.log('WebSocket client connected');
  socket.send(JSON.stringify({ type: 'welcome', message: 'Connected to backend websocket' }));

  socket.on('message', (message) => {
    console.log('Received ws message:', message.toString());
    socket.send(JSON.stringify({ type: 'echo', message: message.toString() }));
  });

  socket.on('close', () => {
    console.log('WebSocket client disconnected');
  });
});

mongoose.connect(uri)
  .then(() => {
    console.log('MongoDB connected');

    server.listen(port, () => {
      console.log(`Server is running on port ${port}`);
      console.log('WebSocket server is running');
    });
  })
  .catch(err => console.error('MongoDB connection error:', err));