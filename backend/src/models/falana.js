//3. Job/Internship Model
const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    company: String,
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    deadline: Date,
    applicants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true },
);

//Example: Job Controller

//For your Job model.

// controllers/jobController.js
const Job = require('../models/Job');

// Post a new job
exports.createJob = async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json({ message: 'Job posted successfully', job });
  } catch (error) {
    res.status(400).json({ message: 'Error posting job', error });
  }
};

// Get all jobs
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find();
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching jobs', error });
  }
};

// Apply for job (just pushing applicant ID to applicants array)
exports.applyForJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    job.applicants.push(req.body.userId);
    await job.save();

    res.status(200).json({ message: 'Applied successfully', job });
  } catch (error) {
    res.status(400).json({ message: 'Error applying for job', error });
  }
};

//Event Controller

//For your Event model.

// controllers/eventController.js
const Event = require('../models/Event');

// Create new event
exports.createEvent = async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json({ message: 'Event created successfully', event });
  } catch (error) {
    res.status(400).json({ message: 'Error creating event', error });
  }
};

// Get all events
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching events', error });
  }
};

// Get single event
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching event', error });
  }
};

// Update event
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.status(200).json({ message: 'Event updated successfully', event });
  } catch (error) {
    res.status(400).json({ message: 'Error updating event', error });
  }
};

// Delete event
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.status(200).json({ message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting event', error });
  }
};

//4. Mentorship Model
const mentorshipSchema = new mongoose.Schema(
  {
    mentor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    mentee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    topic: String,
    status: { type: String, enum: ['requested', 'accepted', 'completed'], default: 'requested' },
    scheduledAt: Date,
  },
  { timestamps: true },
);

module.exports = mongoose.model('Mentorship', mentorshipSchema);

//5. Donation Model
const donationSchema = new mongoose.Schema(
  {
    donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    message: String,
    paymentStatus: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Donation', donationSchema);

//6. Announcement / Notice Model

//For faculty/admin to post official updates.

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetAudience: {
      type: [String],
      enum: ['students', 'faculty', 'alumni', 'all'],
      default: ['all'],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Announcement', announcementSchema);

//Post Controller

//For your Post model (like announcements, alumni sharing experiences, etc.).

// controllers/postController.js
const Post = require('../models/Post');

// Create a new post
exports.createPost = async (req, res) => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.status(201).json({ message: 'Post created successfully', post });
  } catch (error) {
    res.status(400).json({ message: 'Error creating post', error });
  }
};

// Get all posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('author', 'name email');
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching posts', error });
  }
};

// Get single post
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name email');
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching post', error });
  }
};

// Update post
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.status(200).json({ message: 'Post updated successfully', post });
  } catch (error) {
    res.status(400).json({ message: 'Error updating post', error });
  }
};

// Delete post
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting post', error });
  }
};

//7. Message / Chat Model

//For networking between alumni–students.

const messageSchema = new mongoose.Schema(
  {
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Message', messageSchema);

//8. Achievement / Publication Model

//For faculty & alumni to share achievements (awards, research papers, patents).

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: String, enum: ['award', 'publication', 'patent', 'other'], default: 'other' },
    link: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model('Achievement', achievementSchema);

//9. Feedback / Rating Model

//For students to rate mentorship sessions or events.

const feedbackSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true }, // event/mentorship/job
    targetType: { type: String, enum: ['event', 'mentorship', 'job'], required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model('Feedback', feedbackSchema);

//10. Report / Analytics Model

//For faculty/admin dashboards.

const reportSchema = new mongoose.Schema(
  {
    generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reportType: {
      type: String,
      enum: ['userStats', 'eventStats', 'donationStats', 'jobStats'],
      required: true,
    },
    data: mongoose.Schema.Types.Mixed, // flexible JSON for charts
  },
  { timestamps: true },
);

module.exports = mongoose.model('Report', reportSchema);

const Donation = require('../models/Donation');

// 💸 Create a new donation (when donor pledges / starts payment)
exports.createDonation = async (req, res) => {
  try {
    const donation = new Donation(req.body);
    await donation.save();
    res.status(201).json({ message: 'Donation created successfully', donation });
  } catch (error) {
    res.status(400).json({ message: 'Error creating donation', error });
  }
};

// 📋 Get all donations
exports.getDonations = async (req, res) => {
  try {
    const donations = await Donation.find().populate('donor', 'name email');
    res.status(200).json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching donations', error });
  }
};

// Get donations by a specific donor
exports.getDonationsByUser = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.params.userId }).populate(
      'donor',
      'name email',
    );
    res.status(200).json(donations);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user's donations", error });
  }
};

// Update donation payment status (pending -> completed / failed)
exports.updateDonationStatus = async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: req.body.paymentStatus },
      { new: true },
    );
    if (!donation) return res.status(404).json({ message: 'Donation not found' });
    res.status(200).json({ message: 'Donation status updated successfully', donation });
  } catch (error) {
    res.status(400).json({ message: 'Error updating donation status', error });
  }
};

// Delete a donation (optional, usually admin-only)
exports.deleteDonation = async (req, res) => {
  try {
    const donation = await Donation.findByIdAndDelete(req.params.id);
    if (!donation) return res.status(404).json({ message: 'Donation not found' });
    res.status(200).json({ message: 'Donation deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting donation', error });
  }
};

//Discussion Controller

//For your Discussion model (forums, Q&A, alumni-student interaction).

// controllers/discussionController.js
const Discussion = require('../models/Discussion');

// Create a new discussion
exports.createDiscussion = async (req, res) => {
  try {
    const discussion = new Discussion(req.body);
    await discussion.save();
    res.status(201).json({ message: 'Discussion created successfully', discussion });
  } catch (error) {
    res.status(400).json({ message: 'Error creating discussion', error });
  }
};

// Get all discussions
exports.getDiscussions = async (req, res) => {
  try {
    const discussions = await Discussion.find().populate('author', 'name email');
    res.status(200).json(discussions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching discussions', error });
  }
};

// Add reply to discussion
exports.addReply = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });

    discussion.replies.push({ author: req.body.author, text: req.body.text });
    await discussion.save();

    res.status(200).json({ message: 'Reply added successfully', discussion });
  } catch (error) {
    res.status(400).json({ message: 'Error adding reply', error });
  }
};

//notification model
const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  }, // who will receive the notification

  title: {
    type: String,
    required: true,
  },

  message: {
    type: String,
    required: true,
  },

  type: {
    type: String,
    enum: ['event', 'job', 'discussion', 'mentorship', 'general'],
    default: 'general',
  }, // category of notification

  link: {
    type: String,
  }, // optional - link to event/job etc.

  read: {
    type: Boolean,
    default: false,
  }, // to track if user has read it

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Notification', notificationSchema);

//Notification Controller

//For your Notification model (alerts for events, jobs, etc.).

// controllers/notificationController.js
const Notification = require('../models/Notification');

// Create notification
exports.createNotification = async (req, res) => {
  try {
    const notification = new Notification(req.body);
    await notification.save();
    res.status(201).json({ message: 'Notification created successfully', notification });
  } catch (error) {
    res.status(400).json({ message: 'Error creating notification', error });
  }
};

// Get notifications for a user
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.params.userId });
    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching notifications', error });
  }
};

// Mark notification as read
exports.markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true },
    );
    if (!notification) return res.status(404).json({ message: 'Notification not found' });
    res.status(200).json({ message: 'Notification marked as read', notification });
  } catch (error) {
    res.status(400).json({ message: 'Error updating notification', error });
  }
};

// Mentorship Controller

//For your Mentorship model (alumni guiding students).

// controllers/mentorshipController.js
const Mentorship = require('../models/Mentorship');

// Request mentorship
exports.requestMentorship = async (req, res) => {
  try {
    const mentorship = new Mentorship(req.body);
    await mentorship.save();
    res.status(201).json({ message: 'Mentorship request sent', mentorship });
  } catch (error) {
    res.status(400).json({ message: 'Error requesting mentorship', error });
  }
};

// Get all mentorship requests
exports.getMentorships = async (req, res) => {
  try {
    const mentorships = await Mentorship.find().populate('student alumni', 'name email');
    res.status(200).json(mentorships);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching mentorships', error });
  }
};

// Approve mentorship request
exports.approveMentorship = async (req, res) => {
  try {
    const mentorship = await Mentorship.findByIdAndUpdate(
      req.params.id,
      { status: 'approved' },
      { new: true },
    );
    if (!mentorship) return res.status(404).json({ message: 'Mentorship not found' });
    res.status(200).json({ message: 'Mentorship approved', mentorship });
  } catch (error) {
    res.status(400).json({ message: 'Error approving mentorship', error });
  }
};
