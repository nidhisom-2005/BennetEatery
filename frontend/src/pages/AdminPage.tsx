import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { request } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { MenuItem, Outlet, User } from '../types';
import { AnimatedButton } from '../components/AnimatedButton';
import { GlassCard } from '../components/GlassCard';
import { appImages } from '../assets';
import { pageMotion, staggerParent } from '../motion';

export const AdminPage = () => {
  const { token } = useAuth();
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const [itemName, setItemName] = useState('');
  const [itemPrice, setItemPrice] = useState(0);
  const [selectedOutlet, setSelectedOutlet] = useState('');

  const load = async () => {
    const outletData = await request<Outlet[]>('/outlets');
    setOutlets(outletData);
    if (outletData[0] && !selectedOutlet) {
      setSelectedOutlet(outletData[0]._id);
    }

    if (token) {
      const userData = await request<User[]>('/admin/users', {}, token);
      setUsers(userData);
    }
  };

  const loadMenu = async (outletId: string) => {
    const menuData = await request<MenuItem[]>(`/outlets/menu/${outletId}`);
    setMenu(menuData);
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (selectedOutlet) loadMenu(selectedOutlet);
  }, [selectedOutlet]);

  const addMenuItem = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;

    await request(
      '/admin/menu',
      {
        method: 'POST',
        body: JSON.stringify({ outletId: selectedOutlet, name: itemName, price: Number(itemPrice) })
      },
      token
    );

    setItemName('');
    setItemPrice(0);
    loadMenu(selectedOutlet);
  };

  const toggleAvailability = async (item: MenuItem) => {
    if (!token) return;
    await request(
      `/admin/menu/${item._id}`,
      {
        method: 'PUT',
        body: JSON.stringify({ available: !item.available })
      },
      token
    );

    loadMenu(selectedOutlet);
  };

  const changeRole = async (userId: string, role: string) => {
    if (!token) return;
    await request(
      `/admin/users/${userId}/role`,
      {
        method: 'PUT',
        body: JSON.stringify({ role })
      },
      token
    );
    load();
  };

  return (
    <motion.div {...pageMotion} className="page-stack">
      <section className="banner mini">
        <img src={appImages.adminHero} alt="Admin insights" />
        <div className="hero-overlay" />
        <div className="banner-copy">
          <h2>Admin Control Center</h2>
          <p>Keep outlets, menus, and roles in sync.</p>
        </div>
      </section>

      <motion.div variants={staggerParent} initial="hidden" animate="show" className="admin-grid">
        <GlassCard>
          <h3>Menu Management</h3>
          <div className="panel-head">
            <p className="muted">Select outlet</p>
            <select value={selectedOutlet} onChange={(e) => setSelectedOutlet(e.target.value)}>
              {outlets.map((o) => (
                <option key={o._id} value={o._id}>
                  {o.name}
                </option>
              ))}
            </select>
          </div>

          <form onSubmit={addMenuItem} className="inline-form">
            <input placeholder="Item name" value={itemName} onChange={(e) => setItemName(e.target.value)} required />
            <input
              type="number"
              placeholder="Price"
              value={itemPrice}
              onChange={(e) => setItemPrice(Number(e.target.value))}
              required
            />
            <AnimatedButton type="submit" className="btn-primary">
              Add
            </AnimatedButton>
          </form>

          <div className="page-list">
            {menu.map((m) => (
              <div key={m._id} className="menu-row">
                <div>
                  <strong>{m.name}</strong>
                  <p className="muted">Rs {m.price}</p>
                </div>
                <AnimatedButton onClick={() => toggleAvailability(m)} className="btn-outline">
                  {m.available ? 'Set Unavailable' : 'Set Available'}
                </AnimatedButton>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3>User Roles</h3>
          <div className="page-list">
            {users.map((u) => {
              const id = (u.id || u._id) as string;
              return (
                <div key={id} className="menu-row">
                  <div>
                    <strong>{u.name}</strong>
                    <p className="muted">{u.email}</p>
                  </div>
                  <select value={u.role} onChange={(e) => changeRole(id, e.target.value)}>
                    <option value="student">student</option>
                    <option value="vendor">vendor</option>
                    <option value="admin">admin</option>
                  </select>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
};
