import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Order, OrderStatus } from '../models/Order';
import { MenuItem } from '../models/MenuItem';
import { Outlet } from '../models/Outlet';
import { AuthRequest } from '../middleware/auth';
import { User } from '../models/User';
import { sendEmail } from '../utils/mailer';

const allowedTransitions: Record<OrderStatus, OrderStatus[]> = {
  Placed: ['Preparing'],
  Preparing: ['Ready'],
  Ready: ['Picked Up'],
  'Picked Up': []
};

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { outletId, items } = req.body as {
      outletId: string;
      items: { menuItemId: string; qty: number }[];
    };

    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    if (!outletId || !items?.length) {
      return res.status(400).json({ message: 'Outlet and items are required' });
    }

    const outlet = await Outlet.findById(outletId);
    if (!outlet || !outlet.isOpen) {
      return res.status(400).json({ message: 'Outlet unavailable or closed' });
    }

    const itemIds = items.map((i) => new mongoose.Types.ObjectId(i.menuItemId));
    const menuItems = await MenuItem.find({ _id: { $in: itemIds }, outletId, available: true });

    if (menuItems.length !== items.length) {
      return res.status(400).json({ message: 'Some items are unavailable' });
    }

    const normalized = items.map((i) => {
      const menu = menuItems.find((m) => m.id === i.menuItemId);
      if (!menu) {
        throw new Error('Menu item mismatch');
      }
      return {
        menuItemId: menu._id,
        name: menu.name,
        price: menu.price,
        qty: i.qty
      };
    });

    const totalAmount = normalized.reduce((sum, i) => sum + i.price * i.qty, 0);

    const order = await Order.create({
      userId: req.user.id,
      outletId,
      items: normalized,
      totalAmount,
      status: 'Placed'
    });

    return res.status(201).json(order);
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getUserOrders = async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const orders = await Order.find({ userId: req.user.id }).populate('outletId').sort({ createdAt: -1 });
  return res.json(orders);
};

export const getVendorOrders = async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const outlets = await Outlet.find({ vendorId: req.user.id });
  const outletIds = outlets.map((o) => o._id);
  const orders = await Order.find({ outletId: { $in: outletIds } })
    .populate('outletId')
    .populate('userId', 'name email')
    .sort({ createdAt: -1 });

  return res.json(orders);
};

export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { id } = req.params;
    const { status } = req.body as { status: OrderStatus };

    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const outlet = await Outlet.findById(order.outletId);
    const isAdmin = req.user.role === 'admin';
    const isOwnVendor = outlet?.vendorId?.toString() === req.user.id;

    if (!isAdmin && !isOwnVendor) {
      return res.status(403).json({ message: 'You cannot update this order' });
    }

    const nextAllowed = allowedTransitions[order.status];
    if (!nextAllowed.includes(status)) {
      return res.status(400).json({ message: `Invalid status change from ${order.status} to ${status}` });
    }

    order.status = status;
    await order.save();

    if (status === 'Ready') {
      const user = await User.findById(order.userId);
      const outletName = outlet?.name || 'Outlet';
      if (user?.email) {
        await sendEmail(
          user.email,
          'Your Bennett Eatery order is ready!',
          `Your order from ${outletName} is ready for pickup.`
        );
      }
    }

    return res.json(order);
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};
