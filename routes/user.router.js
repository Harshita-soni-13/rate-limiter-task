import express from 'express';
import { registerUser, loginUser } from '../controller/user.controller.js';
import { authGuard } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', authGuard, (req, res) => {
    res.json({ message: 'welcome to profile!', user: req.user });
});
export default router;