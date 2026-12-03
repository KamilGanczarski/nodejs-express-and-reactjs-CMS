import express from 'express';
const router = express.Router();

import {
  authenticateUser,
  authorizePermissions
} from '../middleware/authorization';

import {
  getAllPermissions,
  updatePermission,
  managePermissionToUser,
  deletePermission
} from '../controllers/permission';

router.route('/')
  .get(authenticateUser, authorizePermissions('MANAGE_USER'), getAllPermissions)
  .post(authenticateUser, authorizePermissions('MANAGE_USER'), updatePermission)
  .patch(authenticateUser, authorizePermissions('MANAGE_USER'), managePermissionToUser)
  .delete(authenticateUser, authorizePermissions('MANAGE_USER'), deletePermission);

export default router;
