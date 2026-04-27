
const Tables = () => {
  const tables = [
    { number: 'T-01', capacity: 4, status: 'occupied', currentOrder: 'ORD-045', qrCode: 'QR-001' },
    { number: 'T-02', capacity: 2, status: 'available', currentOrder: null, qrCode: 'QR-002' },
    { number: 'T-03', capacity: 6, status: 'occupied', currentOrder: 'ORD-046', qrCode: 'QR-003' },
    { number: 'T-04', capacity: 4, status: 'reserved', currentOrder: null, qrCode: 'QR-004' },
    { number: 'T-05', capacity: 2, status: 'available', currentOrder: null, qrCode: 'QR-005' },
  ];

  const getStatusBadge = (status) => {
    const badges = {
      available: 'badge-success',
      occupied: 'badge-danger',
      reserved: 'badge-warning',
    };
    return `badge ${badges[status] || 'badge-secondary'}`;
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Table Management</h1>
        <p className="page-subtitle">Manage restaurant tables and QR codes</p>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <button className="btn btn-primary">+ Add New Table</button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Table Number</th>
              <th>Capacity</th>
              <th>Status</th>
              <th>Current Order</th>
              <th>QR Code</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tables.map((table) => (
              <tr key={table.number}>
                <td><strong>{table.number}</strong></td>
                <td>{table.capacity} seats</td>
                <td>
                  <span className={getStatusBadge(table.status)}>
                    {table.status}
                  </span>
                </td>
                <td>{table.currentOrder || '-'}</td>
                <td>{table.qrCode}</td>
                <td>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', marginRight: '0.5rem' }}>
                    View QR
                  </button>
                  <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                    Edit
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

export default Tables;
