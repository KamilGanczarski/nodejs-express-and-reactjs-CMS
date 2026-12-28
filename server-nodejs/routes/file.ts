import express from 'express';
const router = express.Router();

import {
  authenticateUser,
  authorizePermissions
} from '../middleware/authorization';

import {
  uploadFile,
  deleteFile
} from '../controllers/file';

router.route('/')
  .post(authenticateUser, authorizePermissions('MANAGE_PAGES'), uploadFile)
  .delete(authenticateUser, authorizePermissions('MANAGE_PAGES'), deleteFile);

export default router;
