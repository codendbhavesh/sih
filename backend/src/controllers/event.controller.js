import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/apiError.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { uploadOnCloudinary } from '../utils/cloudinary.js';
import { Event } from '../models/event.model.js';

/**
 * Create new event
 * Any logged-in user can create an event
 */
const createEvent = asyncHandler(async (req, res) => {
  const { title, description, date, venue } = req.body;

  if (!title || !date) {
    throw new ApiError(400, 'Title and date are required');
  }

  let attachments = [];
  if (req.files && req.files.attachments) {
    const uploadPromises = req.files.attachments.map(async (file) => {
      const uploaded = await uploadOnCloudinary(file.path);
      return uploaded?.url;
    });
    attachments = await Promise.all(uploadPromises);
  }

  const event = await Event.create({
    title,
    description,
    date,
    venue,
    createdBy: req.user._id,
    attachments,
  });

  return res.status(201).json(new ApiResponse(201, event, 'Event created successfully'));
});

/**
 * Get all events
 */
const getAllEvents = asyncHandler(async (req, res) => {
  const { status, createdBy } = req.query;
  const query = {};

  if (status) query.status = status;
  if (createdBy) query.createdBy = createdBy;

  const events = await Event.find(query)
    .populate('createdBy', 'name email username')
    .populate('participants', 'name email username')
    .sort({ date: 1 });

  return res.status(200).json(new ApiResponse(200, events, 'Events fetched successfully'));
});

/**
 * Get single event
 */
const getEventById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const event = await Event.findById(id)
    .populate('createdBy', 'name email username')
    .populate('participants', 'name email username');

  if (!event) throw new ApiError(404, 'Event not found');

  return res.status(200).json(new ApiResponse(200, event, 'Event fetched successfully'));
});

/**
 * Update event
 * Only creator can update
 */
const updateEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, description, date, venue, status } = req.body;

  const event = await Event.findById(id);
  if (!event) throw new ApiError(404, 'Event not found');

  if (event.createdBy.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You are not authorized to update this event');
  }

  // Handle attachments
  let newAttachments = event.attachments;
  if (req.files && req.files.attachments) {
    const uploadPromises = req.files.attachments.map(async (file) => {
      const uploaded = await uploadOnCloudinary(file.path);
      return uploaded?.url;
    });
    newAttachments = [...newAttachments, ...(await Promise.all(uploadPromises))];
  }

  event.title = title || event.title;
  event.description = description || event.description;
  event.date = date || event.date;
  event.venue = venue || event.venue;
  event.status = status || event.status;
  event.attachments = newAttachments;

  await event.save();

  return res.status(200).json(new ApiResponse(200, event, 'Event updated successfully'));
});

/**
 * Delete event
 * Only creator can delete
 */
const deleteEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const event = await Event.findById(id);
  if (!event) throw new ApiError(404, 'Event not found');

  if (event.createdBy.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You are not authorized to delete this event');
  }

  await event.deleteOne();

  return res.status(200).json(new ApiResponse(200, {}, 'Event deleted successfully'));
});

/**
 * Approve / Reject event
 * Only admins can approve/reject
 */
const updateEventStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!['approved', 'rejected', 'pending'].includes(status)) {
    throw new ApiError(400, 'Invalid status');
  }

  if (req.user.role !== 'admin') {
    throw new ApiError(403, 'Only admins can update event status');
  }

  const event = await Event.findById(id);
  if (!event) throw new ApiError(404, 'Event not found');

  event.status = status;
  await event.save();

  return res.status(200).json(new ApiResponse(200, event, `Event ${status} successfully`));
});

/**
 * Join event
 */
const joinEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const event = await Event.findById(id);
  if (!event) throw new ApiError(404, 'Event not found');

  if (event.participants.includes(req.user._id)) {
    throw new ApiError(400, 'You are already a participant');
  }

  event.participants.push(req.user._id);
  await event.save();

  return res.status(200).json(new ApiResponse(200, event, 'Joined event successfully'));
});

/**
 * Leave event
 */
const leaveEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const event = await Event.findById(id);
  if (!event) throw new ApiError(404, 'Event not found');

  event.participants = event.participants.filter((p) => p.toString() !== req.user._id.toString());

  await event.save();

  return res.status(200).json(new ApiResponse(200, event, 'Left event successfully'));
});

export {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  updateEventStatus,
  joinEvent,
  leaveEvent,
};
