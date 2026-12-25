import express from 'express';
import cors from 'cors';
import { router } from './routes.js';

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json({ limit: '50kb' }));
app.get('/', (req, res) => res.json({ status: 'Flashcard API is running' }));
app.use('/api', router);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: 'Request failed' });
});

if (!process.env.VERCEL) {
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`API on http://localhost:${port}`));
}

export default app;
