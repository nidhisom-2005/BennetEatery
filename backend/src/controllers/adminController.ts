import { Request, Response } from 'express';
import { Outlet } from '../models/Outlet';
import { MenuItem } from '../models/MenuItem';
import { User } from '../models/User';

export const createOutlet = async (req: Request, res: Response) => {
  const { name, location, isOpen = true, vendorId } = req.body;
  if (!name || !location) {
    return res.status(400).json({ message: 'Name and location are required' });
  }

  const outlet = await Outlet.create({ name, location, isOpen, vendorId });
  return res.status(201).json(outlet);
};

export const createMenuItem = async (req: Request, res: Response) => {
  const { outletId, name, price, available = true } = req.body;
  if (!outletId || !name || price === undefined) {
    return res.status(400).json({ message: 'outletId, name, price are required' });
  }

  const item = await MenuItem.create({ outletId, name, price, available });
  return res.status(201).json(item);
};

export const updateMenuItem = async (req: Request, res: Response) => {
  const { id } = req.params;
  const item = await MenuItem.findByIdAndUpdate(id, req.body, { new: true });
  if (!item) {
    return res.status(404).json({ message: 'Menu item not found' });
  }
  return res.json(item);
};

export const deleteMenuItem = async (req: Request, res: Response) => {
  const { id } = req.params;
  const item = await MenuItem.findByIdAndDelete(id);
  if (!item) {
    return res.status(404).json({ message: 'Menu item not found' });
  }

  return res.json({ message: 'Menu item deleted' });
};

export const getUsers = async (_req: Request, res: Response) => {
  const users = await User.find({}, 'name email role').sort({ createdAt: -1 });
  return res.json(users);
};

export const updateUserRole = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!['student', 'vendor', 'admin'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role' });
  }

  const user = await User.findByIdAndUpdate(id, { role }, { new: true, fields: 'name email role' });
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.json(user);
};
