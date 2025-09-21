import Router from 'express';
import {
  changePassword,
  getUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../controllers/user.controller.js';
import { upload } from '../middlewares/multer.middleware.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router();

router.route('/register').post(
  upload.fields([
    {
      name: 'profilePicture',
      maxCount: 1,
    },
    {
      name: 'coverImage',
      maxCount: 1,
    },
  ]),
  registerUser,
);

router.route('/login').post(upload.none(), loginUser);
router.route('/logout').post(verifyJWT, upload.none(), logoutUser);
router.route('/change-password').put(verifyJWT, upload.none(), changePassword);
router.route('current-user').get(verifyJWT, getUser);

export default router;
