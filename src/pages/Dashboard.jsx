import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll();
      setProducts(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products. Please try again.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      setDeleteLoading(id);
      await productAPI.delete(id);
      setProducts(products.filter(product => product._id !== id));
    } catch (err) {
      alert('Failed to delete product. Please try again.');
      console.error('Error deleting product:', err);
    } finally {
      setDeleteLoading(null);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getCategoryBadge = (category) => {
    return category === 'jewelry' ? '💎 Jewelry' : '🌸 Flowers';
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading-spinner">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h2>Products</h2>
          <p className="subtitle">Manage your handmade jewelry and flowers</p>
        </div>
        <Link to="/add-product" className="btn btn-add">
          ➕ Add Product
        </Link>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={fetchProducts} className="retry-btn">Retry</button>
        </div>
      )}

      {products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h3>No products yet</h3>
          <p>Start by adding your first handmade product</p>
          <Link to="/add-product" className="btn btn-primary">
            Add Product
          </Link>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product._id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="category-badge">
                  {getCategoryBadge(product.category)}
                </span>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{formatPrice(product.price)}</p>
                <p className="product-description">
                  {product.description.slice(0, 100)}
                  {product.description.length > 100 ? '...' : ''}
                </p>
                <div className="product-actions">
                  <Link 
                    to={`/edit-product/${product._id}`}
                    className="btn btn-edit"
                  >
                    ✏️ Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="btn btn-delete"
                    disabled={deleteLoading === product._id}
                  >
                    {deleteLoading === product._id ? 'Deleting...' : '🗑️ Delete'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
