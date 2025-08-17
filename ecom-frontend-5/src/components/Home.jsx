import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import AppContext from "../Context/Context";
import unplugged from "../assets/unplugged.png"

const Home = ({ selectedCategory }) => {
  const { data, isError, addToCart, refreshData } = useContext(AppContext);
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

  // Generate random ratings and reviews for demo
  const generateRating = () => {
    const rating = (Math.random() * 2 + 3).toFixed(1); // Random rating between 3.0-5.0
    const reviews = Math.floor(Math.random() * 200) + 10; // Random reviews between 10-210
    return { rating, reviews };
  };

  // Generate random discount for demo
  const generateDiscount = () => {
    const hasDiscount = Math.random() > 0.5; // 50% chance of having discount
    if (hasDiscount) {
      const discountPercent = Math.floor(Math.random() * 30) + 5; // 5-35% discount
      return discountPercent;
    }
    return 0;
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
      {/* Welcome Section */}
      {!selectedCategory && (
        <div className="welcome-section">
          <div className="welcome-content">
            <div className="welcome-text">
              <h1 className="welcome-title">
                Welcome to <span className="brand-highlight">GoldenMart</span>
              </h1>
              <p className="welcome-subtitle">
                Discover premium products at unbeatable prices. From electronics to fashion, 
                we bring you the best selection with exceptional quality and service.
              </p>
              <div className="welcome-features">
                <div className="feature">
                  <span className="feature-icon">🚚</span>
                  <span>Free Shipping</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🛡️</span>
                  <span>Secure Payment</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">↩️</span>
                  <span>Easy Returns</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">⭐</span>
                  <span>Premium Quality</span>
                </div>
              </div>
            </div>
            <div className="welcome-visual">
              <div className="welcome-card">
                <div className="welcome-card-content">
                  <h3>Special Offers</h3>
                  <p>Up to 50% off on selected items</p>
                  <button className="welcome-cta">Shop Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Category Header */}
      {selectedCategory && (
        <div className="category-header">
          <h2 className="category-title">
            {selectedCategory} Products
          </h2>
          <p className="category-subtitle">
            Discover our premium {selectedCategory.toLowerCase()} collection
          </p>
        </div>
      )}
      
      <div className="grid">
        {filteredProducts.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
            <h3>No Products Available</h3>
            <p>We're currently updating our inventory. Please check back soon!</p>
          </div>
        ) : (
          filteredProducts.map((product) => {
            const { id, brand, name, price, productAvailable, imageUrl } = product;
            const { rating, reviews } = generateRating();
            const discountPercent = generateDiscount();
            const originalPrice = price;
            const discountedPrice = discountPercent > 0 ? (price * (100 - discountPercent) / 100).toFixed(2) : price;
            
            return (
              <div className="card" key={id} style={{ position: 'relative' }}>
                {/* Product ID */}
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  fontSize: '0.8rem',
                  color: '#6b7280',
                  zIndex: 2
                }}>
                  id: {id}
                </div>

                {/* User Action Icons */}
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  zIndex: 3
                }}>
                  <button style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#2563eb',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: 'white',
                    fontSize: '14px',
                    transition: 'all 0.2s ease'
                  }}
                  title="Compare Product">
                    ⚖️
                  </button>
                  <button style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#dc2626',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: 'white',
                    fontSize: '14px',
                    transition: 'all 0.2s ease'
                  }}
                  title="Add to Wishlist">
                    ♡
                  </button>
                </div>

                <Link
                  to={`/product/${id}`}
                  style={{ textDecoration: "none", color: "inherit", height: "100%" }}
                >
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
                      
                      {/* Ratings and Reviews */}
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '8px',
                        marginBottom: '1rem'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          {[...Array(5)].map((_, index) => (
                            <span key={index} style={{ 
                              color: index < Math.floor(rating) ? '#fbbf24' : 
                                     index < Math.ceil(rating) && index >= Math.floor(rating) ? '#fbbf24' : '#d1d5db',
                              fontSize: '16px'
                            }}>
                              ★
                            </span>
                          ))}
                        </div>
                        <span style={{ fontSize: '14px', color: '#6b7280' }}>
                          💬 {reviews}
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      {/* Pricing */}
                      <div style={{ marginBottom: '1rem' }}>
                        {discountPercent > 0 ? (
                          <div>
                            <div style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '8px',
                              marginBottom: '4px'
                            }}>
                              <span style={{ 
                                textDecoration: 'line-through',
                                color: '#6b7280',
                                fontSize: '0.9rem'
                              }}>
                                ₹{originalPrice}
                              </span>
                              <span style={{ 
                                color: '#059669',
                                fontSize: '0.8rem',
                                fontWeight: '600'
                              }}>
                                -{discountPercent}%
                              </span>
                            </div>
                            <div style={{ 
                              fontSize: '1.25rem',
                              fontWeight: '700',
                              color: '#1f2937'
                            }}>
                              ₹{discountedPrice}
                            </div>
                          </div>
                        ) : (
                          <div style={{ 
                            fontSize: '1.25rem',
                            fontWeight: '700',
                            color: '#2563eb'
                          }}>
                            ₹{price}
                          </div>
                        )}
                      </div>
                      
                      <button
                        className="btn-hover"
                        style={{ 
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart(product);
                        }}
                        disabled={!productAvailable}
                      >
                        🛒 {productAvailable ? "Add to Cart" : "Out of Stock"}
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Home;
