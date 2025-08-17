import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import AppContext from "../Context/Context";
import unplugged from "../assets/unplugged.png"

const AdminDashboard = ({ selectedCategory }) => {
  const { data, isError, refreshData } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [isDataFetched, setIsDataFetched] = useState(false);

  useEffect(() => {
    if (!isDataFetched) {
      refreshData();
      setIsDataFetched(true);
    }
  }, [refreshData, isDataFetched]);

  useEffect(() => {
    if (data && data.length > 0) {
      const fetchImagesAndUpdateProducts = async () => {
        const updatedProducts = await Promise.all(
          data.map(async (product) => {
            try {
              const response = await axios.get(
                `http://localhost:8080/api/product/${product.id}/image`,
                { responseType: "blob" }
              );
              const imageUrl = URL.createObjectURL(response.data);
              return { ...product, imageUrl };
            } catch (error) {
              console.error(
                "Error fetching image for product ID:",
                product.id,
                error
              );
              return { ...product, imageUrl: "placeholder-image-url" };
            }
          })
        );
        setProducts(updatedProducts);
      };

      fetchImagesAndUpdateProducts();
    }
  }, [data]);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  const handleDeleteProduct = async (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://localhost:8080/api/product/${productId}`);
        refreshData();
        alert("Product deleted successfully!");
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Error deleting product. Please try again.");
      }
    }
  };

  if (isError) {
    return (
      <div className="content">
        <div className="error">
          <img src={unplugged} alt="Error" style={{ width: '100px', height: '100px', marginBottom: '1rem' }}/>
          <h3>Connection Error</h3>
          <p>Unable to connect to the server. Please check your connection and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="content">
      {/* Admin Header */}
      <div className="admin-header">
        <div className="admin-header-content">
          <div className="admin-header-text">
            <h1 className="admin-title">
              Admin <span className="brand-highlight">Dashboard</span>
            </h1>
            <p className="admin-subtitle">
              Manage your product inventory, view analytics, and control your e-commerce platform.
            </p>
            <div className="admin-stats">
              <div className="stat">
                <span className="stat-number">{products.length}</span>
                <span className="stat-label">Total Products</span>
              </div>
              <div className="stat">
                <span className="stat-number">{filteredProducts.length}</span>
                <span className="stat-label">Filtered Products</span>
              </div>
              <div className="stat">
                <span className="stat-number">{products.filter(p => p.productAvailable).length}</span>
                <span className="stat-label">In Stock</span>
              </div>
            </div>
          </div>
          <div className="admin-header-actions">
            <Link to="/add_product" className="admin-cta-primary">
              ➕ Add New Product
            </Link>
            <button className="admin-cta-secondary">
              📊 View Analytics
            </button>
          </div>
        </div>
      </div>

      {/* Category Header */}
      {selectedCategory && (
        <div className="category-header">
          <h2 className="category-title">
            {selectedCategory} Products
          </h2>
          <p className="category-subtitle">
            Managing {selectedCategory.toLowerCase()} inventory
          </p>
        </div>
      )}
      
      <div className="grid">
        {filteredProducts.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
            <h3>No Products Available</h3>
            <p>Start by adding your first product to the inventory.</p>
            <Link to="/add_product" className="btn-hover">
              Add First Product
            </Link>
          </div>
        ) : (
          filteredProducts.map((product) => {
            const { id, brand, name, price, productAvailable, imageUrl, stockQuantity } = product;
            
            return (
              <div className="card admin-card" key={id} style={{ position: 'relative' }}>
                {/* Product ID */}
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  fontSize: '0.8rem',
                  color: '#6b7280',
                  zIndex: 2,
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  padding: '2px 6px',
                  borderRadius: '4px'
                }}>
                  ID: {id}
                </div>

                {/* Stock Status Badge */}
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  fontSize: '0.75rem',
                  color: productAvailable ? '#059669' : '#dc2626',
                  backgroundColor: productAvailable ? '#d1fae5' : '#fee2e2',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontWeight: '600',
                  zIndex: 2
                }}>
                  {productAvailable ? 'In Stock' : 'Out of Stock'}
                </div>

                <img
                  src={imageUrl}
                  alt={name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                  }}
                />
                <div className="card-body">
                  <div>
                    <h5 className="card-title">
                      {name}
                    </h5>
                    <p className="card-brand">
                      Brand: {brand}
                    </p>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      marginBottom: '1rem'
                    }}>
                      <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#2563eb' }}>
                        ₹{price}
                      </span>
                      <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>
                        Stock: {stockQuantity}
                      </span>
                    </div>
                  </div>
                  
                  <div className="admin-actions">
                    <Link
                      to={`/product/${id}`}
                      className="btn-admin-view"
                    >
                      👁️ View Details
                    </Link>
                    <Link
                      to={`/product/update/${id}`}
                      className="btn-admin-edit"
                    >
                      ✏️ Edit Product
                    </Link>
                    <button
                      className="btn-admin-delete"
                      onClick={() => handleDeleteProduct(id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
