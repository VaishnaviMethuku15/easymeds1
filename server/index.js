const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const { getMongoUri, getPort } = require('./lib/config');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// DB
const mongoUri = getMongoUri();
mongoose
  .connect(mongoUri)
  .then(() => {
    console.log(`Connected to MongoDB at ${mongoUri}`);
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

// API routes
app.use('/api/suggest', require('./routes/suggest'));

// Static frontend
const publicDir = path.join(__dirname, '..', 'public');
app.use(express.static(publicDir));
app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

const port = getPort();
app.listen(port, () => {
  console.log(`EasyMeds server listening on http://localhost:${port}`);
});





