import { Router } from 'express';
import { query } from './db.js';

export const router = Router();
const COLS = 'id, question, answer';

router.param('device', (req, res, next, id) =>
  /^[a-z0-9-]{10,60}$/.test(id) ? next() : res.status(400).json({ error: 'Invalid id' }));
router.param('id', (req, res, next, id) =>
  /^\d{1,9}$/.test(id) ? next() : res.status(400).json({ error: 'Invalid card id' }));

function valid(req, res, next) {
  const { question, answer } = req.body ?? {};
  const ok = [question, answer].every((v) => typeof v === 'string' && v.trim() && v.length <= 500);
  return ok ? next() : res.status(400).json({ error: 'Question and answer are required' });
}

router.get('/cards/:device', async (req, res) => {
  const { rows } = await query(`SELECT ${COLS} FROM cards WHERE device_id = $1 ORDER BY id`, [req.params.device]);
  res.json(rows);
});

router.post('/cards/:device', valid, async (req, res) => {
  const { rows } = await query(
    `INSERT INTO cards (device_id, question, answer) VALUES ($1, $2, $3) RETURNING ${COLS}`,
    [req.params.device, req.body.question, req.body.answer]);
  res.status(201).json(rows[0]);
});

router.put('/cards/:device/:id', valid, async (req, res) => {
  const { rows } = await query(
    `UPDATE cards SET question = $1, answer = $2 WHERE id = $3 AND device_id = $4 RETURNING ${COLS}`,
    [req.body.question, req.body.answer, req.params.id, req.params.device]);
  return rows[0] ? res.json(rows[0]) : res.status(404).json({ error: 'Card not found' });
});

router.delete('/cards/:device/:id', async (req, res) => {
  await query('DELETE FROM cards WHERE id = $1 AND device_id = $2', [req.params.id, req.params.device]);
  res.status(204).end();
});
