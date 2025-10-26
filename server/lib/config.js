function getMongoUri() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/easymeds';
  return uri;
}

function getPort() {
  const port = parseInt(process.env.PORT || '3000', 10);
  return Number.isNaN(port) ? 3000 : port;
}

module.exports = {
  getMongoUri,
  getPort
};





