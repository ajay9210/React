import express from 'express';
import {
  signUp,
  signIn,
  fillBasicProfile,
  addSkills,
  getProfile,
  updateProfile
} from '../controllers/userController.js';
import authenticateToken from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/signup', signUp);
router.post('/signin', signIn);
router.post('/basic/profile', authenticateToken, fillBasicProfile);
router.post('/skills', authenticateToken, addSkills);
router.get('/profile', authenticateToken, getProfile);
router.put("/profile/edit", authenticateToken, updateProfile);

export default router;
