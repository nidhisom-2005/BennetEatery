import { Order } from '../types';

const statusClass: Record<Order['status'], string> = {
  Placed: 'status status-placed',
  Preparing: 'status status-preparing',
  Ready: 'status status-ready',
  'Picked Up': 'status status-picked'
};

export const StatusBadge = ({ status }: { status: Order['status'] }) => {
  return <span className={statusClass[status]}>{status}</span>;
};
