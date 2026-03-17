import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { request } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { MenuItem, Outlet } from '../types';
import { AnimatedButton } from '../components/AnimatedButton';
import { GlassCard } from '../components/GlassCard';
import { MemeToast } from '../components/MemeToast';
import { appImages, getFoodImage, memeLines } from '../assets';
import { pageMotion, staggerParent } from '../motion';

interface CartItem {
  menuItemId: string;
  name: string;
  price: number;
  qty: number;
}

export const StudentPage = () => {
  const { token } = useAuth();
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [selectedOutlet, setSelectedOutlet] = useState<string>('');
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    request<Outlet[]>('/outlets').then((data) => {
      setOutlets(data);
      if (data[0]) setSelectedOutlet(data[0]._id);
    });
  }, []);

  useEffect(() => {
    if (!selectedOutlet) return;
    request<MenuItem[]>(`/outlets/menu/${selectedOutlet}`).then(setMenu);
  }, [selectedOutlet]);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [message]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.menuItemId === item._id);
      if (exists) {
        return prev.map((p) => (p.menuItemId === item._id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { menuItemId: item._id, name: item.name, price: item.price, qty: 1 }];
    });
  };

  const total = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart]);

  const placeOrder = async () => {
    if (!token || !selectedOutlet || cart.length === 0) return;

    try {
      await request(
        '/orders',
        {
          method: 'POST',
          body: JSON.stringify({
            outletId: selectedOutlet,
            items: cart.map((c) => ({ menuItemId: c.menuItemId, qty: c.qty }))
          })
        },
        token
      );
      setCart([]);
      setMessage(memeLines.orderPlaced);
    } catch (err) {
      setMessage((err as Error).message);
    }
  };

  return (
    <motion.div {...pageMotion} className="page-stack">
      <section className="banner">
        <img src={appImages.studentHero} alt="Food spread" />
        <div className="hero-overlay" />
        <div className="banner-copy">
          <h2>Pick your meal. Skip the queue.</h2>
          <p>Peak hour survival mode: activated.</p>
        </div>
      </section>

      <motion.div variants={staggerParent} initial="hidden" animate="show" className="student-grid">
        <GlassCard>
          <div className="panel-head">
            <h3>Menu Explorer</h3>
            <select value={selectedOutlet} onChange={(e) => setSelectedOutlet(e.target.value)}>
              {outlets.map((o) => (
                <option key={o._id} value={o._id}>
                  {o.name} ({o.isOpen ? 'Open' : 'Closed'})
                </option>
              ))}
            </select>
          </div>

          <div className="menu-grid">
            {menu.map((item) => (
              <article key={item._id} className="menu-card">
                <img src={getFoodImage(item.name)} alt={item.name} loading="lazy" />
                <div className="menu-body">
                  <h4>{item.name}</h4>
                  <p>Rs {item.price}</p>
                  <AnimatedButton
                    onClick={() => addToCart(item)}
                    disabled={!item.available}
                    className="btn-primary"
                  >
                    {item.available ? 'Add to Cart' : 'Unavailable'}
                  </AnimatedButton>
                </div>
              </article>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="cart-card">
          <h3>Your Cart</h3>
          {cart.length === 0 && <p className="muted">{memeLines.emptyCart}</p>}
          <div className="cart-list">
            {cart.map((c) => (
              <div key={c.menuItemId} className="cart-item">
                <span>{c.name}</span>
                <strong>x{c.qty}</strong>
              </div>
            ))}
          </div>
          <p className="total">Total: Rs {total}</p>
          <AnimatedButton onClick={placeOrder} disabled={cart.length === 0} className="btn-primary btn-block">
            Place Order
          </AnimatedButton>
        </GlassCard>
      </motion.div>

      <MemeToast text={message} />
    </motion.div>
  );
};
