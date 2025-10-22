const express = require('express');
const cors = require('cors');
const os = require('os');
const http = require('http');
const productRoutes = require('./products');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

http.createServer((req, res) => {
  console.log(`Method: ${req.method}, URL: ${req.url}`);
}).listen(0);

app.use('/products', productRoutes);

console.log(os.platform());
console.log(os.cpus().length);
console.log(os.hostname());

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
