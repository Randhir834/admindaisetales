import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { productAPI } from '../services/api';
import './EditProduct.css';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getById(id);
      setProduct(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch product details');
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      setSaving(true);
      setError(null);

      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('price', String(formData.price));
      payload.append('description', formData.description);
      payload.append('category', formData.category);

      // Keep existing images if any
      if (formData.keepImages && formData.existingImages?.length > 0) {
        payload.append('keepImages', 'true');
        // Send existing images as JSON string
        payload.append('existingImagesJson', JSON.stringify(formData.existingImages));
      }

      // Append new image files
      if (formData.imageFiles && formData.imageFiles.length > 0) {
        formData.imageFiles.forEach((file) => {
          payload.append('images', file);
        });
      }

      await productAPI.updateWithFormData(id, payload);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update product');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="edit-product">
        <div className="loading-spinner">Loading product details...</div>
      </div>
    );
  }

  if (!product && !loading) {
    return (
      <div className="edit-product">
        <div className="error-state">
          <h3>Product not found</h3>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-product">
      <div className="page-header">
        <h2>Edit Product</h2>
        <p className="subtitle">Update product details</p>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <ProductForm 
        initialData={product}
        onSubmit={handleSubmit}
        submitLabel="Update Product"
        loading={saving}
      />
    </div>
  );
};

export default EditProduct;
