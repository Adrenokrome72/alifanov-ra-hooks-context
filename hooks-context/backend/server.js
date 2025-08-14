import express from 'express';
import cors from 'cors';

const app = express();
const port = 7171;

app.use(cors());

app.get('/data', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/error', (req, res) => {
  res.status(500).send('Internal Server Error');
});

app.get('/loading', (req, res) => {
  setTimeout(() => {
    res.json({ status: 'ok' });
  }, 5000);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});