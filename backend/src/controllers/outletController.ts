import { Request, Response } from 'express';
import { Outlet } from '../models/Outlet';
import { MenuItem } from '../models/MenuItem';

export const getOutlets = async (_req: Request, res: Response) => {
  const outlets = await Outlet.find().sort({ createdAt: -1 });
  return res.json(outlets);
};

export const getMenuByOutlet = async (req: Request, res: Response) => {
  const { outletId } = req.params;
  const menu = await MenuItem.find({ outletId }).sort({ createdAt: -1 });
  return res.json(menu);
};
