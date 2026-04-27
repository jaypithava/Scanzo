import { useState } from 'react';

const Orders = () => {
  const [filter, setFilter] = useState('all');

  const orders = [
    { id: 'ORD-001', table: 'T-12', customer: 'John Doe', items: 3, total: '$45.99', status: 'preparing', time: '10:30 AM' },
    { id: 'ORD-002', table: 'T-08', customer: 'Jane Smith', items: 2, total: '$32.50', status: 'ready', time: '10:25 AM' },
    { id: 'ORD-003', table: 'T-15', customer: 'Bob Johnson', items: 5, total: '$78.25', status: 'confirmed', time: '10:20 AM' },
    { id: 'ORD-004', table: 'T-03', customer: 'Alice Brown', items: 4, total: '$56.00', status: 'delivered', time: '10:15 AM' },
    { id: 'ORD-005', table: 'T-22', customer: 'Charlie Wilson', items: 2, total: '$28.75', status: 'pending', time: '10:10 AM' },
  ];

  const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge-warning',
      confirmed: 'badge-info',
      preparing: 'badge-info',
      ready: 'badge-success',
      delivered: 'badge-success',
      cancelled: 'badge-danger',
    };
    return `badge ${badges[status] || 'badge-secondary'}`;
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Orders</h1>
        <p className="page-subtitle">Manage all restaurant orders</p>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {['all', 'pending', 'confirmed', 'preparing', 'ready', 'delivered'].map((status) => (
            <button
              key={status}
              className={`btn ${filter === status ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilter(status)}
              style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Table</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td><strong>{order.id}</strong></td>
                <td>{order.table}</td>
                <td>{order.customer}</td>
                <td>{order.items} items</td>
                <td><strong>{order.total}</strong></td>
                <td>
                  <span className={getStatusBadge(order.status)}>
                    {order.status}
                  </span>
                </td>
                <td>{order.time}</td>
                <td>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
