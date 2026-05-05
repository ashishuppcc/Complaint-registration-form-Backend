const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('<h1>App Page</h1><p>Welcome to the main page!</p>');
});

app.get('/hello', (req, res) => {
  res.send('<h1>Hello Page</h1><p>Hello there!</p>');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
