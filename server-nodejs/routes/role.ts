import express from 'express';
const router = express.Router();

import {
  authenticateUser,
  authorizePermissions
} from '../middleware/authorization';

import {
  getRoles,
  createRole,
  deleteRole
} from '../controllers/role';

router.route('/')
  .get(authenticateUser, authorizePermissions('MANAGE_USER'), getRoles)
  .post(authenticateUser, authorizePermissions('MANAGE_USER'), createRole)
  .delete(authenticateUser, authorizePermissions('MANAGE_USER'), deleteRole);

export default router;
