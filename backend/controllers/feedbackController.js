import { getFeedback, addFeedback, deleteFeedback } from '../models/Feedback.js';

export const getAllFeedback = async (req, res) => {
  try {
    const feedbackList = await getFeedback();
    res.json(feedbackList);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving feedback', error: error.message });
  }
};

export const createFeedback = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required.' });
    }

    const newFeedback = await addFeedback({ name, email, message });
    res.status(201).json(newFeedback);
  } catch (error) {
    res.status(500).json({ message: 'Error creating feedback', error: error.message });
  }
};

export const deleteFeedbackEntry = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: 'Feedback ID is required.' });
    }

    const deletedFeedback = await deleteFeedback(id);

    if (!deletedFeedback) {
      return res.status(404).json({ message: 'Inquiry not found.' });
    }

    res.json({ message: 'Inquiry deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting feedback', error: error.message });
  }
};
