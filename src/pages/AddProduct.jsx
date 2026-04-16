import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { productAPI } from '../services/api';
import './AddProduct.css';

const AddProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      setError(null);

      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('price', String(formData.price));
      payload.append('description', formData.description);
      payload.append('category', formData.category);

      // Append multiple image files
      if (formData.imageFiles && formData.imageFiles.length > 0) {
        formData.imageFiles.forEach((file) => {
          payload.append('images', file);
        });
      }

      await productAPI.createWithFormData(payload);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create product');
      setLoading(false);
    }
  };

  return (
    <div className="add-product">
      <div className="page-header">
        <h2>Add New Product</h2>
        <p className="subtitle">Create a new handmade jewelry or flower product</p>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <ProductForm 
        onSubmit={handleSubmit}
        submitLabel="Create Product"
        loading={loading}
      />
    </div>
  );
};

export default AddProduct;
