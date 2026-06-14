import { Request, Response } from 'express';
import Reservation from '../models/Reservation.js';
import { AuthRequest } from '../middleware/auth.js';

export const createReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, phone, date, time, guests } = req.body;

    if (!name || !phone || !date || !time || !guests) {
      res.status(400).json({ message: 'All fields are required' });
      return;
    }

    const reservation = await Reservation.create({
      name,
      phone,
      date: new Date(date),
      time,
      guests: Number(guests),
    });

    res.status(201).json(reservation);
  } catch (error) {
    console.error('Create reservation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getReservations = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    console.error('Get reservations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateReservationStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
      res.status(400).json({ message: 'Invalid status' });
      return;
    }

    const reservation = await Reservation.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!reservation) {
      res.status(404).json({ message: 'Reservation not found' });
      return;
    }

    res.json(reservation);
  } catch (error) {
    console.error('Update reservation status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};