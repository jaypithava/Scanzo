
const Dashboard = () => {
  const stats = [
    { label: 'Total Orders Today', value: '156', icon: '📦', change: '+12%' },
    { label: 'Revenue Today', value: '$3,245', icon: '💰', change: '+8%' },
    { label: 'Active Tables', value: '24/30', icon: '🪑', change: '80%' },
    { label: 'Avg Order Value', value: '$28.50', icon: '📊', change: '+5%' },
  ];

  const recentOrders = [
    { id: 'ORD-001', table: 'T-12', items: 3, total: '$45.99', status: 'preparing', time: '5 min ago' },
    { id: 'ORD-002', table: 'T-08', items: 2, total: '$32.50', status: 'ready', time: '12 min ago' },
    { id: 'ORD-003', table: 'T-15', items: 5, total: '$78.25', status: 'confirmed', time: '18 min ago' },
    { id: 'ORD-004', table: 'T-03', items: 4, total: '$56.00', status: 'delivered', time: '25 min ago' },
  ];

  const getStatusBadge = (status) => {
    const badges = {
      preparing: 'badge-info',
      ready: 'badge-success',
      confirmed: 'badge-warning',
      delivered: 'badge-success',
    };
    return `badge ${badges[status] || 'badge-secondary'}`;
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-value">{stat.value}</div>
            <div style={{ color: '#28A745', fontSize: '0.875rem', marginTop: '0.5rem' }}>
              {stat.change} from yesterday
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="card-title">Recent Orders</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Table</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id}>
                <td><strong>{order.id}</strong></td>
                <td>{order.table}</td>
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
                    View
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

export default Dashboard;
