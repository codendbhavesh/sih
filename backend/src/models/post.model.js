import mongoose, { Schema } from 'mongoose';

const commentSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false },
);

const postSchema = new Schema(
  {
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true, trim: true },
    media: [
      {
        type: String, // URL of image/video
      },
    ],
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    comments: [commentSchema],
    tags: [{ type: String, trim: true }],
    visibility: {
      type: String,
      enum: ['public', 'private', 'friends'],
      default: 'public',
    },
  },
  { timestamps: true },
);

// Instance method to like a post
postSchema.methods.like = async function (userId) {
  if (!this.likes.includes(userId)) {
    this.likes.push(userId);
    await this.save();
  }
  return this;
};

// Instance method to unlike a post
postSchema.methods.unlike = async function (userId) {
  this.likes = this.likes.filter((id) => id.toString() !== userId.toString());
  await this.save();
  return this;
};

// Instance method to add a comment
postSchema.methods.addComment = async function (userId, text) {
  this.comments.push({ user: userId, text });
  await this.save();
  return this;
};

// Static method to get posts by a user
postSchema.statics.findByAuthor = function (authorId) {
  return this.find({ author: authorId }).sort({ createdAt: -1 });
};

// Static method to get recent public posts
postSchema.statics.getRecentPublicPosts = function (limit = 10) {
  return this.find({ visibility: 'public' })
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('author', 'name username profilePicture');
};

export const Post = mongoose.model('Post', postSchema);
