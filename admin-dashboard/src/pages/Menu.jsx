
const Menu = () => {
  const menuItems = [
    { id: 1, name: 'Margherita Pizza', category: 'Pizza', price: '$14.99', status: 'available', image: '🍕' },
    { id: 2, name: 'Spaghetti Carbonara', category: 'Pasta', price: '$16.99', status: 'available', image: '🍝' },
    { id: 3, name: 'Caesar Salad', category: 'Appetizers', price: '$9.99', status: 'available', image: '🥗' },
    { id: 4, name: 'Grilled Salmon', category: 'Main Course', price: '$24.99', status: 'available', image: '🐟' },
    { id: 5, name: 'Tiramisu', category: 'Desserts', price: '$7.99', status: 'unavailable', image: '🍰' },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Menu Management</h1>
        <p className="page-subtitle">Manage your restaurant menu items</p>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <button className="btn btn-primary">+ Add New Item</button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map((item) => (
              <tr key={item.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '2rem' }}>{item.image}</span>
                    <strong>{item.name}</strong>
                  </div>
                </td>
                <td>{item.category}</td>
                <td><strong>{item.price}</strong></td>
                <td>
                  <span className={`badge ${item.status === 'available' ? 'badge-success' : 'badge-danger'}`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', marginRight: '0.5rem' }}>
                    Edit
                  </button>
                  <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                    Delete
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

export default Menu;
