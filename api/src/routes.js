import express from 'express';
import { pick } from './utils/pick.js';
import { getConfigById } from './services/droneConfig.js';
import { listLogs, createLog } from './services/droneLogs.js';

export const router = express.Router();

router.get('/health', (req, res) => res.json({ ok: true }));

router.get('/configs/:droneId', async (req, res, next) => {
  try {
    const { droneId } = req.params;
    const full = await getConfigById(droneId);
    const cfg = pick(full, ['drone_id', 'drone_name', 'light', 'country', 'weight', 'weigh']);
    if (cfg.weigh && !cfg.weight) cfg.weight = cfg.weigh; delete cfg.weigh;
    res.json(cfg);
  } catch (e) { next(e); }
});

router.get('/status/:droneId', async (req, res, next) => {
  try {
    const { droneId } = req.params;
    const full = await getConfigById(droneId);
    const out = pick(full, ['condition']);
    res.json(out);
  } catch (e) { next(e); }
});

router.get('/logs/:droneId', async (req, res, next) => {
  try {
    const { droneId } = req.params;
    const { page = '1', perPage = '12' } = req.query;
    const data = await listLogs({
      droneId,
      page: Number(page) || 1,
      perPage: Number(perPage) || 12,
    });
    if (req.query.page || req.query.perPage) return res.json(data);
    res.json(data.items);
  } catch (e) { next(e); }
});

router.post('/logs', async (req, res, next) => {
  try {
    const { drone_id, drone_name, country, celsius } = req.body ?? {};
    if ([drone_id, drone_name, country, celsius].some(v => v === undefined)) {
      return res.status(400).json({
        error: 'Required fields: drone_id, drone_name, country, celsius',
      });
    }
    const created = await createLog({ drone_id: Number(drone_id), drone_name, country, celsius: Number(celsius) });
    res.status(201).json(created);
  } catch (e) { next(e); }
});
