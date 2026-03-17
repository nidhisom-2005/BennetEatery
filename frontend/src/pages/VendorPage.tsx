import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { request } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Order } from '../types';
import { AnimatedButton } from '../components/AnimatedButton';
import { GlassCard } from '../components/GlassCard';
import { StatusBadge } from '../components/StatusBadge';
import { appImages, memeLines } from '../assets';
import { pageMotion, staggerParent } from '../motion';

const nextStatus: Record<Order['status'], Order['status'] | null> = {
  Placed: 'Preparing',
  Preparing: 'Ready',
  Ready: 'Picked Up',
  'Picked Up': null
};

export const VendorPage = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchOrders = () => {
    if (!token) return;
    request<Order[]>('/orders/vendor', {}, token).then(setOrders).catch(() => undefined);
  };

  useEffect(() => {
    fetchOrders();
    const timer = setInterval(fetchOrders, 5000);
    return () => clearInterval(timer);
  }, [token]);

  const moveOrder = async (order: Order) => {
    const next = nextStatus[order.status];
    if (!next || !token) return;

    await request(
      `/orders/${order._id}/status`,
      {
        method: 'PUT',
        body: JSON.stringify({ status: next })
      },
      token
    );

    fetchOrders();
  };

  return (
    <motion.div {...pageMotion} className="page-stack">
      <section className="banner mini">
        <img src={appImages.vendorHero} alt="Vendor dashboard" />
        <div className="hero-overlay" />
        <div className="banner-copy">
          <h2>Vendor Queue Control</h2>
          <p>From order storm to smooth pickup flow.</p>
        </div>
      </section>

      <motion.div variants={staggerParent} initial="hidden" animate="show" className="page-list">
        {orders.map((o) => (
          <GlassCard key={o._id} className="vendor-row">
            <div>
              <p className="muted">Order ID</p>
              <h4>{o._id.slice(-8).toUpperCase()}</h4>
            </div>
            <div>
              <p className="muted">Student</p>
              <h4>{(o as { userId?: { name?: string } }).userId?.name || 'N/A'}</h4>
            </div>
            <StatusBadge status={o.status} />
            <AnimatedButton onClick={() => moveOrder(o)} disabled={!nextStatus[o.status]} className="btn-primary">
              {nextStatus[o.status] ? `Move to ${nextStatus[o.status]}` : 'Completed'}
            </AnimatedButton>
          </GlassCard>
        ))}
        {orders.length === 0 && <GlassCard>{memeLines.vendorIdle}</GlassCard>}
      </motion.div>
    </motion.div>
  );
};
