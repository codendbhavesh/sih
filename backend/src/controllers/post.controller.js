import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/apiError.js';
import { Post } from '../models/post.model.js';
import { User } from '../models/user.model.js';
import { uploadOnCloudinary } from '../utils/cloudinary.js';
import { ApiResponse } from '../utils/apiResponse.js';

// Create a new post
const createPost = asyncHandler(async (req, res) => {
  const { content, tags, visibility } = req.body;

  if (!content || content.trim() === '') {
    throw new ApiError(400, 'Post content is required');
  }

  let mediaUrls = [];
  if (req.files && Array.isArray(req.files.media)) {
    const uploadPromises = req.files.media.map((file) => uploadOnCloudinary(file.path));
    const uploadedMedia = await Promise.all(uploadPromises);
    mediaUrls = uploadedMedia.map((m) => m.url);
  }

  const post = await Post.create({
    author: req.user._id,
    content,
    media: mediaUrls,
    tags,
    visibility: visibility || 'public',
  });

  const createdPost = await Post.findById(post._id).populate(
    'author',
    'name username profilePicture',
  );
  return res.status(201).json(new ApiResponse(200, createdPost, 'Post created successfully'));
});

// Get a single post by ID
const getPost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.postId)
    .populate('author', 'name username profilePicture')
    .populate('comments.user', 'name username profilePicture');

  if (!post) {
    throw new ApiError(404, 'Post not found');
  }

  return res.status(200).json(new ApiResponse(200, post, 'Post fetched successfully'));
});

// Get posts by a user
const getPostsByUser = asyncHandler(async (req, res) => {
  const posts = await Post.findByAuthor(req.params.userId)
    .populate('author', 'name username profilePicture')
    .populate('comments.user', 'name username profilePicture');

  return res.status(200).json(new ApiResponse(200, posts, 'User posts fetched successfully'));
});

// Update a post
const updatePost = asyncHandler(async (req, res) => {
  const { content, tags, visibility } = req.body;

  const post = await Post.findById(req.params.postId);

  if (!post) {
    throw new ApiError(404, 'Post not found');
  }

  if (post.author.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You are not authorized to update this post');
  }

  post.content = content || post.content;
  post.tags = tags || post.tags;
  post.visibility = visibility || post.visibility;

  await post.save();
  const updatedPost = await Post.findById(post._id)
    .populate('author', 'name username profilePicture')
    .populate('comments.user', 'name username profilePicture');

  return res.status(200).json(new ApiResponse(200, updatedPost, 'Post updated successfully'));
});

// Delete a post
const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.postId);

  if (!post) {
    throw new ApiError(404, 'Post not found');
  }

  if (post.author.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You are not authorized to delete this post');
  }

  await post.remove();
  return res.status(200).json(new ApiResponse(200, {}, 'Post deleted successfully'));
});

// Like a post
const likePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post) throw new ApiError(404, 'Post not found');

  await post.like(req.user._id);
  return res.status(200).json(new ApiResponse(200, post, 'Post liked successfully'));
});

// Unlike a post
const unlikePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post) throw new ApiError(404, 'Post not found');

  await post.unlike(req.user._id);
  return res.status(200).json(new ApiResponse(200, post, 'Post unliked successfully'));
});

// Add a comment
const addComment = asyncHandler(async (req, res) => {
  const { text } = req.body;

  if (!text || text.trim() === '') {
    throw new ApiError(400, 'Comment text is required');
  }

  const post = await Post.findById(req.params.postId);
  if (!post) throw new ApiError(404, 'Post not found');

  await post.addComment(req.user._id, text);

  const updatedPost = await Post.findById(post._id)
    .populate('author', 'name username profilePicture')
    .populate('comments.user', 'name username profilePicture');

  return res.status(200).json(new ApiResponse(200, updatedPost, 'Comment added successfully'));
});

// Get recent public posts for feed
const getRecentPosts = asyncHandler(async (req, res) => {
  const posts = await Post.getRecentPublicPosts(20);
  return res.status(200).json(new ApiResponse(200, posts, 'Recent posts fetched successfully'));
});

export {
  createPost,
  getPost,
  getPostsByUser,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
  addComment,
  getRecentPosts,
};
