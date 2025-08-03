npm init -y
npm install express
const express = require('express');
const app = express();
const path = require('path');

const PORT = 3000;

// Serve static files from the frontend folder
app.use(express.static(path.join(__dirname, '../front end')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../front end/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
