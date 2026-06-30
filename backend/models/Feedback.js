import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';

const feedbackSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const FeedbackModel = mongoose.model('Feedback', feedbackSchema);

// JSON Fallback path
const jsonPath = path.resolve('data/feedback.json');

const ensureJsonFile = () => {
  const dir = path.dirname(jsonPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(jsonPath)) {
    fs.writeFileSync(jsonPath, JSON.stringify([], null, 2));
  }
};

export const getFeedback = async () => {
  if (mongoose.connection.readyState === 1) {
    return await FeedbackModel.find().sort({ createdAt: -1 });
  } else {
    ensureJsonFile();
    const data = fs.readFileSync(jsonPath, 'utf8');
    return JSON.parse(data);
  }
};

export const addFeedback = async (feedbackData) => {
  if (mongoose.connection.readyState === 1) {
    const newFeedback = new FeedbackModel(feedbackData);
    return await newFeedback.save();
  } else {
    ensureJsonFile();
    const data = fs.readFileSync(jsonPath, 'utf8');
    const feedbackList = JSON.parse(data);
    const newFeedback = {
      id: Date.now().toString(),
      ...feedbackData,
      createdAt: new Date().toISOString()
    };
    feedbackList.unshift(newFeedback);
    fs.writeFileSync(jsonPath, JSON.stringify(feedbackList, null, 2));
    return newFeedback;
  }
};

export const deleteFeedback = async (feedbackId) => {
  if (mongoose.connection.readyState === 1) {
    return await FeedbackModel.findByIdAndDelete(feedbackId);
  } else {
    ensureJsonFile();
    const data = fs.readFileSync(jsonPath, 'utf8');
    const feedbackList = JSON.parse(data);
    const filteredFeedback = feedbackList.filter((item) => item.id !== feedbackId && item._id !== feedbackId);

    if (filteredFeedback.length === feedbackList.length) {
      return null;
    }

    fs.writeFileSync(jsonPath, JSON.stringify(filteredFeedback, null, 2));
    return { id: feedbackId };
  }
};

export default FeedbackModel;
