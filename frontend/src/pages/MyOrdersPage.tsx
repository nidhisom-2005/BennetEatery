import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { request } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Order } from '../types';
import { GlassCard } from '../components/GlassCard';
import { StatusBadge } from '../components/StatusBadge';
import { appImages, memeLines } from '../assets';
import { pageMotion, staggerParent } from '../motion';

export const MyOrdersPage = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchOrders = () => {
    if (!token) return;
    request<Order[]>('/orders/my', {}, token).then(setOrders).catch(() => undefined);
  };

  useEffect(() => {
    fetchOrders();
    const timer = setInterval(fetchOrders, 5000);
    return () => clearInterval(timer);
  }, [token]);

  return (
    <motion.div {...pageMotion} className="page-stack">
      <section className="banner mini">
        <img src={appImages.ordersHero} alt="Order tracking" />
        <div className="hero-overlay" />
        <div className="banner-copy">
          <h2>Track your order flow</h2>
          <p>Realtime-ish updates every 5 seconds.</p>
        </div>
      </section>

      <motion.div variants={staggerParent} initial="hidden" animate="show" className="page-list">
        {orders.map((o) => (
          <GlassCard key={o._id} className="order-row">
            <div>
              <p className="muted">Outlet</p>
              <h4>{o.outletId?.name || 'Outlet'}</h4>
            </div>
            <StatusBadge status={o.status} />
            <div>
              <p className="muted">Total</p>
              <h4>Rs {o.totalAmount}</h4>
            </div>
          </GlassCard>
        ))}
        {orders.length === 0 && <GlassCard>{memeLines.noOrders}</GlassCard>}
      </motion.div>
    </motion.div>
  );
};
