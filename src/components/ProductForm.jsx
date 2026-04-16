import { useState, useEffect } from 'react';
import './ProductForm.css';

const ProductForm = ({ initialData, onSubmit, submitLabel, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: 'jewelry'
  });
  const [imageFiles, setImageFiles] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        price: initialData.price || '',
        description: initialData.description || '',
        category: initialData.category || 'jewelry'
      });
      // Handle existing images (from 'images' array or legacy 'image' field)
      const images = initialData.images || (initialData.image ? [initialData.image] : []);
      setExistingImages(images);
      setPreviewImages([]);
      setImageFiles([]);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    
    // Limit to 5 total images (existing + new)
    const totalImages = existingImages.length + previewImages.length + files.length;
    if (totalImages > 5) {
      alert(`Maximum 5 images allowed. You currently have ${existingImages.length + previewImages.length} images.`);
      return;
    }
    
    // Create preview URLs for new files
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPreviewImages(prev => [...prev, ...newPreviews]);
    setImageFiles(prev => [...prev, ...files]);
  };

  const removeNewImage = (index) => {
    URL.revokeObjectURL(previewImages[index]);
    setPreviewImages(prev => prev.filter((_, i) => i !== index));
    setImageFiles(prev => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const totalImages = existingImages.length + imageFiles.length;
    if (totalImages === 0) {
      alert('Please upload at least one product image.');
      return;
    }

    onSubmit({
      ...formData,
      price: Number(formData.price),
      imageFiles,
      keepImages: existingImages.length > 0,
      existingImages
    });
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-left">
          <div className="form-group">
            <label htmlFor="name">Product Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Handmade Silver Earrings"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Price (₹) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g., 599"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="jewelry">Jewelry</option>
                <option value="flowers">Flowers</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="images">Product Images * (Max 5)</label>
            <input
              type="file"
              id="images"
              name="images"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              disabled={existingImages.length + previewImages.length >= 5}
            />
            <p className="form-hint">
              Upload up to 5 images. {existingImages.length + previewImages.length}/5 selected.
            </p>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your product..."
              rows="5"
              required
            />
          </div>
        </div>

        <div className="form-right">
          <label>Image Previews</label>
          <div className="images-preview-grid">
            {/* Existing images (from database) */}
            {existingImages.map((img, index) => (
              <div key={`existing-${index}`} className="preview-item">
                <img src={img} alt={`Existing ${index + 1}`} />
                <button 
                  type="button" 
                  className="remove-image-btn"
                  onClick={() => removeExistingImage(index)}
                >
                  ×
                </button>
              </div>
            ))}
            {/* New uploaded images */}
            {previewImages.map((img, index) => (
              <div key={`new-${index}`} className="preview-item">
                <img src={img} alt={`Preview ${index + 1}`} />
                <button 
                  type="button" 
                  className="remove-image-btn"
                  onClick={() => removeNewImage(index)}
                >
                  ×
                </button>
              </div>
            ))}
            {/* Placeholder if no images */}
            {existingImages.length === 0 && previewImages.length === 0 && (
              <div className="preview-placeholder">
                <span>🖼️</span>
                <p>Upload images to see previews</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
