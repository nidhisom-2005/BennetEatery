export const appImages = {
  authHero:
    'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1400&q=80',
  studentHero:
    'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1400&q=80',
  ordersHero:
    'https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?auto=format&fit=crop&w=1400&q=80',
  vendorHero:
    'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&q=80',
  adminHero:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80'
};

export const memeLines = {
  emptyCart: 'Bro added only vibes. Add fries too.',
  orderPlaced: 'Order deployed successfully. Campus ops are go.',
  vendorIdle: 'No orders. Perfect time for chai and planning.',
  noOrders: 'No orders yet. Your food arc starts now.'
};

export const getFoodImage = (name: string): string => {
  const value = name.toLowerCase();

  if (value.includes('burger')) {
    return 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80';
  }
  if (value.includes('coffee') || value.includes('soda')) {
    return 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80';
  }
  if (value.includes('dosa')) {
    return 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80';
  }
  if (value.includes('roll')) {
    return 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1200&q=80';
  }
  return 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80';
};
