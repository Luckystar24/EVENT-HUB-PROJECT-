const Feedback = require('../models/Feedback');
const Registration = require('../models/Registration');
const Event = require('../models/Event');

// Create feedback (User)
exports.createFeedback = async (req, res) => {
  try {
    const { event_id, comment, rating } = req.body;
    const user_id = req.user?.id;

    const event = await Event.findById(event_id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    // Check event date has passed
    if (new Date(event.event_date) > new Date())
      return res.status(400).json({ message: 'Feedback can only be given after event date.' });

    // Check if user registered
    const registered = await Registration.findByEventUser(event_id, user_id);
    if (!registered)
      return res.status(403).json({ message: 'Only registered users can give feedback.' });

    const feedback = await Feedback.create({ user_id, event_id, comment, rating });
    res.status(201).json({ message: 'Feedback submitted successfully', feedback });
  } catch (err) {
    console.error('Feedback Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all feedback (Admin)
exports.getAllFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.findAll();
    res.json(feedbacks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get feedback for a specific event (Admin or Organizer)
exports.getFeedbackByEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const feedbacks = await Feedback.findByEvent(eventId);
    res.json(feedbacks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get feedback received for all events created by current user (Organizer view)
exports.getFeedbackByOrganizer = async (req, res) => {
  try {
    const organizer_id = req.user?.id;
    const feedbacks = await Feedback.findByOrganizer(organizer_id);
    res.json(feedbacks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};


