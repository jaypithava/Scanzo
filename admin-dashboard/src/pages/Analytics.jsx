
const Analytics = () => {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Analytics</h1>
        <p className="page-subtitle">View detailed analytics and reports</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Revenue (Month)</div>
          <div className="stat-value">$45,678</div>
          <div style={{ color: '#28A745', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            +15% from last month
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Orders (Month)</div>
          <div className="stat-value">1,234</div>
          <div style={{ color: '#28A745', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            +8% from last month
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Average Order Value</div>
          <div className="stat-value">$37.02</div>
          <div style={{ color: '#28A745', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            +3% from last month
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Customer Satisfaction</div>
          <div className="stat-value">4.8/5.0</div>
          <div style={{ color: '#28A745', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Based on 456 reviews
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Popular Items</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Orders</th>
              <th>Revenue</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Margherita Pizza</td>
              <td>342</td>
              <td>$5,127.58</td>
              <td>⭐ 4.7</td>
            </tr>
            <tr>
              <td>Spaghetti Carbonara</td>
              <td>289</td>
              <td>$4,910.11</td>
              <td>⭐ 4.9</td>
            </tr>
            <tr>
              <td>Grilled Salmon</td>
              <td>156</td>
              <td>$3,898.44</td>
              <td>⭐ 4.8</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Analytics;
