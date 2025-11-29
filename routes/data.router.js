import express from 'express';
import { getData } from '../controller/data.controller.js';
import { combinedRateLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// GET /api/data endpoint with rate limiting
router.get('/data', combinedRateLimiter, getData);

export default router;