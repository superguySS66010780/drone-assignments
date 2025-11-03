import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import pino from 'pino';
import { router } from './routes.js';

const app = express();
const log = pino();

app.use(cors());
app.use(express.json());
app.use('/api', router);

app.use((err, req, res, next) => {
  const status = err.status || 500;
  log.error({ err }, 'Request error');
  res.status(status).json({ error: err.message || 'Server error' });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
