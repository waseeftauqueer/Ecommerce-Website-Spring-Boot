import React, { useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    description: "",
    price: "",
    category: "",
    stockQuantity: "",
    releaseDate: "",
    productAvailable: false,
  });
  const [image, setImage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const submitHandler = (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("imageFile", image);
    formData.append(
      "product",
      new Blob([JSON.stringify(product)], { type: "application/json" })
    );

    axios
      .post("http://localhost:8080/api/product", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        console.log("Product added successfully:", response.data);
        alert("Product added successfully");
        // Reset form
        setProduct({
          name: "",
          brand: "",
          description: "",
          price: "",
          category: "",
          stockQuantity: "",
          releaseDate: "",
          productAvailable: false,
        });
        setImage(null);
      })
      .catch((error) => {
        console.error("Error adding product:", error);
        alert("Error adding product");
      });
  };

  return (
    <div className="content">
      <div className="center-container">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: '#1f2937', marginBottom: '0.5rem' }}>Add New Product</h2>
          <p style={{ color: '#6b7280' }}>Create a new product listing for GoldenMart</p>
        </div>
        
        <form onSubmit={submitHandler} style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label className="form-label">
                Product Name *
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter product name"
                onChange={handleInputChange}
                value={product.name}
                name="name"
                required
              />
            </div>
            
            <div>
              <label className="form-label">
                Brand *
              </label>
              <input
                type="text"
                name="brand"
                className="form-control"
                placeholder="Enter brand name"
                value={product.brand}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label className="form-label">
              Description *
            </label>
            <textarea
              className="form-control"
              placeholder="Add detailed product description"
              value={product.description}
              name="description"
              onChange={handleInputChange}
              rows="4"
              required
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label className="form-label">
                Price (₹) *
              </label>
              <input
                type="number"
                className="form-control"
                placeholder="0.00"
                onChange={handleInputChange}
                value={product.price}
                name="price"
                min="0"
                step="0.01"
                required
              />
            </div>
            
            <div>
              <label className="form-label">
                Category *
              </label>
              <select
                className="form-control"
                value={product.category}
                onChange={handleInputChange}
                name="category"
                required
              >
                <option value="">Select category</option>
                <option value="Laptop">Laptop</option>
                <option value="Headphone">Headphone</option>
                <option value="Mobile">Mobile</option>
                <option value="Electronics">Electronics</option>
                <option value="Toys">Toys</option>
                <option value="Fashion">Fashion</option>
              </select>
            </div>

            <div>
              <label className="form-label">
                Stock Quantity *
              </label>
              <input
                type="number"
                className="form-control"
                placeholder="Available units"
                onChange={handleInputChange}
                value={product.stockQuantity}
                name="stockQuantity"
                min="0"
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label className="form-label">
                Release Date *
              </label>
              <input
                type="date"
                className="form-control"
                value={product.releaseDate}
                name="releaseDate"
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div>
              <label className="form-label">
                Product Image *
              </label>
              <input
                className="form-control"
                type="file"
                onChange={handleImageChange}
                accept="image/*"
                required
              />
            </div>
          </div>

          <div style={{ 
            marginBottom: '2rem',
            padding: '1rem',
            backgroundColor: '#f3f4f6',
            borderRadius: '8px',
            border: '1px solid #e5e7eb'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                name="productAvailable"
                id="productAvailable"
                checked={product.productAvailable}
                onChange={(e) =>
                  setProduct({ ...product, productAvailable: e.target.checked })
                }
                style={{ width: '18px', height: '18px' }}
              />
              <label htmlFor="productAvailable" style={{ 
                margin: 0,
                fontWeight: '500',
                color: '#1f2937'
              }}>
                Product Available for Purchase
              </label>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button
              type="submit"
              style={{
                padding: '1rem 3rem',
                backgroundColor: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                minWidth: '200px'
              }}
            >
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
