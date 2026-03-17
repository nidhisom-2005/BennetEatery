import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from './config/db';
import { User } from './models/User';
import { Outlet } from './models/Outlet';
import { MenuItem } from './models/MenuItem';
import { Order } from './models/Order';

const seed = async () => {
  await connectDB();

  await Promise.all([
    Order.deleteMany({}),
    MenuItem.deleteMany({}),
    Outlet.deleteMany({}),
    User.deleteMany({})
  ]);

  const passwordPlain = 'Password123';
  const passwordHash = await bcrypt.hash(passwordPlain, 10);

  const [admin, vendor, student] = await User.create([
    {
      name: 'Admin User',
      email: 'admin@bennett.edu.in',
      password: passwordHash,
      role: 'admin'
    },
    {
      name: 'Vendor User',
      email: 'vendor@bennett.edu.in',
      password: passwordHash,
      role: 'vendor'
    },
    {
      name: 'Student User',
      email: 'student@bennett.edu.in',
      password: passwordHash,
      role: 'student'
    }
  ]);

  const [outlet1, outlet2] = await Outlet.create([
    {
      name: 'Main Canteen',
      location: 'Academic Block',
      isOpen: true,
      vendorId: vendor._id
    },
    {
      name: 'Cafe 101',
      location: 'Hostel Complex',
      isOpen: true,
      vendorId: vendor._id
    }
  ]);

  await MenuItem.create([
    { outletId: outlet1._id, name: 'Veg Burger', price: 80, available: true },
    { outletId: outlet1._id, name: 'Cold Coffee', price: 60, available: true },
    { outletId: outlet1._id, name: 'Paneer Roll', price: 90, available: true },
    { outletId: outlet2._id, name: 'Masala Dosa', price: 70, available: true },
    { outletId: outlet2._id, name: 'Samosa', price: 20, available: true },
    { outletId: outlet2._id, name: 'Lemon Soda', price: 30, available: true }
  ]);

  console.log('\nSeed complete. Demo users:');
  console.log(`Admin   : admin@bennett.edu.in / ${passwordPlain}`);
  console.log(`Vendor  : vendor@bennett.edu.in / ${passwordPlain}`);
  console.log(`Student : student@bennett.edu.in / ${passwordPlain}`);

  await mongoose.connection.close();
};

seed()
  .then(() => process.exit(0))
  .catch(async (error) => {
    console.error('Seed failed:', error);
    await mongoose.connection.close();
    process.exit(1);
  });
