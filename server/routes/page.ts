import express from 'express';
const router = express.Router();

import {
  authenticateUser,
  authorizePermissions
} from '../middleware/authorization';

import {
  getAllPages
} from '../controllers/page';

router.route('/')
  .get(authenticateUser, authorizePermissions('MANAGE_PAGES'), getAllPages);

export default router;
