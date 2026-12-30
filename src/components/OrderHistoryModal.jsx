import { useState, useEffect } from 'react';
import { fetchOrdersFromApi } from '../api';

export default function OrderHistoryModal({ isOpen, onClose }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    setLoading(true);
    setError('');

    fetchOrdersFromApi()
      .then((data) => {
        setOrders(data);
      })
      .catch(() => {
        setError('Could not connect to SQL Server API (start NordicLivingApi in Visual Studio).');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'flex-end',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          backgroundColor: '#fff',
          height: '100%',
          padding: '24px',
          overflowY: 'auto',
          boxShadow: '-4px 0 20px rgba(0,0,0,0.12)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '1.4rem' }}>Order History (SQL Server)</h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: '1px solid #ddd',
              borderRadius: '6px',
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: '1rem',
            }}
          >
            ✕
          </button>
        </div>

        {loading && <p>Loading orders from database...</p>}
        {error && <p style={{ color: '#b91c1c', background: '#fef2f2', padding: '12px', borderRadius: '8px' }}>{error}</p>}

        {!loading && !error && orders.length === 0 && (
          <p style={{ color: '#666' }}>No orders found in the database yet.</p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {orders.map((order) => {
            let parsedItems = [];
            try {
              parsedItems = JSON.parse(order.itemsJson || '[]');
            } catch {
              parsedItems = [];
            }

            return (
              <div
                key={order.id}
                style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: '10px',
                  padding: '16px',
                  backgroundColor: '#fafafa',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <strong>Order #{order.id}</strong>
                  <span style={{ fontSize: '0.85rem', color: '#666' }}>
                    {new Date(order.createdAt).toLocaleDateString('sv-SE')}
                  </span>
                </div>

                <div style={{ fontSize: '0.9rem', marginBottom: '10px', color: '#333' }}>
                  <div><strong>Customer:</strong> {order.customerName}</div>
                  <div><strong>Email:</strong> {order.customerEmail}</div>
                </div>

                {parsedItems.length > 0 && (
                  <ul style={{ margin: '8px 0', paddingLeft: '18px', fontSize: '0.9rem', color: '#444' }}>
                    {parsedItems.map((item, idx) => (
                      <li key={idx}>
                        {item.name} × {item.quantity} ({item.price * item.quantity} SEK)
                      </li>
                    ))}
                  </ul>
                )}

                <div style={{ marginTop: '10px', paddingTop: '8px', borderTop: '1px solid #e5e7eb', fontWeight: 'bold', textAlign: 'right' }}>
                  Total: {order.totalPrice} SEK
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
