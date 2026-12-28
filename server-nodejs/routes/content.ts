import express from 'express';
const router = express.Router();

import {
  authenticateUser,
  authorizePermissions
} from '../middleware/authorization';

import {
  addContent,
  updateContent,
  deleteContent
} from '../controllers/content';

router.route('/')
  .post(authenticateUser, authorizePermissions('MANAGE_PAGES'), addContent)
  .patch(authenticateUser, authorizePermissions('MANAGE_PAGES'), updateContent)
  .delete(authenticateUser, authorizePermissions('MANAGE_PAGES'), deleteContent);

export default router;
