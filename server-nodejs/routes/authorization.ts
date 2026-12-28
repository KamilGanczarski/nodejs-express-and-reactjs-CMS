import express from 'express';
const router = express.Router();
import {
  login,
  logout,
  checkValidToken,
  changePassword,
  resetDB
} from '../controllers/authorization';
import { authenticateUser } from '../middleware/authorization';

// Login
router.route('/login')
  .post(login);

// Logout
router.route('/logout')
  .get(logout);

// Check login
router.route('/check-token')
  .get(authenticateUser, checkValidToken);

// Change password
router.route('/change-password')
  .post(authenticateUser, changePassword);

// Change password
router.route('/reset-database')
  .post(authenticateUser, resetDB);

export default router;
