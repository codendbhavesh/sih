import Router from 'express';
import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  updateEventStatus,
  joinEvent,
  leaveEvent,
} from '../controllers/event.controller.js';
import { upload } from '../middlewares/multer.middleware.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router();

// Create new event
router
  .route('/')
  .post(verifyJWT, upload.fields([{ name: 'attachments', maxCount: 5 }]), createEvent)
  .get(getAllEvents); // public: list all events

// Get / Update / Delete single event
router
  .route('/:id')
  .get(getEventById) // public: view event
  .put(verifyJWT, upload.fields([{ name: 'attachments', maxCount: 5 }]), updateEvent)
  .delete(verifyJWT, deleteEvent);

// Approve/Reject Event (admin)
router.route('/:id/status').patch(verifyJWT, updateEventStatus);

// Join & Leave Event
router.route('/:id/join').post(verifyJWT, joinEvent);
router.route('/:id/leave').post(verifyJWT, leaveEvent);

export default router;
