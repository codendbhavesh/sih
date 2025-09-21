import Router from 'express';
import { verifyJWT } from '../middlewares/auth.middleware.js';
import { upload } from '../middlewares/multer.middleware.js';
import {
  createPost,
  getPost,
  getPostsByUser,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
  addComment,
  getRecentPosts,
} from '../controllers/post.controller.js';

const router = Router();

// Create a new post (with optional media)
router.route('/').post(
  verifyJWT,
  upload.fields([
    {
      name: 'media',
      maxCount: 5, // allow up to 5 media files per post
    },
  ]),
  createPost,
);

// Get recent public posts for feed
router.route('/feed').get(verifyJWT, getRecentPosts);

// Get all posts by a specific user
router.route('/user/:userId').get(verifyJWT, getPostsByUser);

// Get, update, or delete a single post
router
  .route('/:postId')
  .get(verifyJWT, getPost)
  .put(verifyJWT, updatePost)
  .delete(verifyJWT, deletePost);

// Like a post
router.route('/:postId/like').post(verifyJWT, likePost);

// Unlike a post
router.route('/:postId/unlike').post(verifyJWT, unlikePost);

// Add a comment
router.route('/:postId/comment').post(verifyJWT, addComment);

export default router;
