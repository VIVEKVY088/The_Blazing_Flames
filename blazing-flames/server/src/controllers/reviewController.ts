import { Request, Response } from 'express';
import Review from '../models/Review.js';
import { AuthRequest } from '../middleware/auth.js';

export const getReviews = async (_req: Request, res: Response): Promise<void> => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createReview = async (req: Request, res: Response): Promise<void> => {
  try {
    const { customerName, rating, comment } = req.body;

    if (!customerName || !rating || !comment) {
      res.status(400).json({ message: 'All fields are required' });
      return;
    }

    const review = await Review.create({
      customerName,
      rating: Number(rating),
      comment,
    });

    res.status(201).json(review);
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const review = await Review.findByIdAndDelete(id);
    if (!review) {
      res.status(404).json({ message: 'Review not found' });
      return;
    }
    res.json({ message: 'Review deleted' });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};