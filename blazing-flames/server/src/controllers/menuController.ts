import { Request, Response } from 'express';
import MenuItem from '../models/MenuItem.js';
import { AuthRequest } from '../middleware/auth.js';

export const getMenuItems = async (_req: Request, res: Response): Promise<void> => {
  try {
    const items = await MenuItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    console.error('Get menu items error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createMenuItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, category, description, price, isPopular } = req.body;
    const image = (req as any).file?.path || '';

    const item = await MenuItem.create({
      name,
      category,
      description,
      price: Number(price),
      image,
      isPopular: Boolean(isPopular),
    });

    res.status(201).json(item);
  } catch (error) {
    console.error('Create menu item error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateMenuItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updates: Record<string, any> = { ...req.body };
    const file = (req as any).file;

    if (file) {
      updates.image = file.path;
    }

    if (updates.price) updates.price = Number(updates.price);
    if (updates.isPopular) updates.isPopular = Boolean(updates.isPopular);

    const item = await MenuItem.findByIdAndUpdate(id, updates, { new: true });
    if (!item) {
      res.status(404).json({ message: 'Menu item not found' });
      return;
    }

    res.json(item);
  } catch (error) {
    console.error('Update menu item error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteMenuItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const item = await MenuItem.findByIdAndDelete(id);
    if (!item) {
      res.status(404).json({ message: 'Menu item not found' });
      return;
    }
    res.json({ message: 'Menu item deleted' });
  } catch (error) {
    console.error('Delete menu item error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};