import express from 'express';
const router = express.Router();

import {
  authenticateUser,
  authorizePermissions,
  authorizeToPage
} from '../middleware/authorization';

import {
  getAllComponents,
  toggleComponent,
  changeComponentsOrder
} from '../controllers/component';

router.route('/')
  .get(authorizeToPage, getAllComponents)
  .patch(authenticateUser, authorizePermissions('MANAGE_PAGES'), toggleComponent);

router.route('/change-order')
  .patch(authenticateUser, authorizePermissions('MANAGE_PAGES'), changeComponentsOrder);

export default router;
