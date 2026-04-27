
const Settings = () => {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Manage restaurant settings and preferences</p>
      </div>

      <div className="card">
        <h2 className="card-title">Restaurant Information</h2>
        <form>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Restaurant Name</label>
            <input type="text" defaultValue="The Gourmet Kitchen" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #dee2e6' }} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Address</label>
            <input type="text" defaultValue="123 Main Street, Downtown, NY 10001" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #dee2e6' }} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Phone</label>
            <input type="tel" defaultValue="+1-234-567-8900" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #dee2e6' }} />
          </div>
          <button type="submit" className="btn btn-primary">Save Changes</button>
        </form>
      </div>

      <div className="card">
        <h2 className="card-title">Operating Hours</h2>
        <p style={{ color: '#6c757d', marginBottom: '1rem' }}>Set your restaurant's operating hours</p>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Opening Time</label>
          <input type="time" defaultValue="11:00" style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #dee2e6' }} />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Closing Time</label>
          <input type="time" defaultValue="23:00" style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #dee2e6' }} />
        </div>
        <button type="submit" className="btn btn-primary">Save Changes</button>
      </div>
    </div>
  );
};

export default Settings;
