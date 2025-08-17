import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { useState } from "react";
import AppContext from "../Context/Context";
import axios from "../axios";

const UserProduct = () => {
  const { id } = useParams();
  const { addToCart } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/api/product/${id}`
        );
        setProduct(response.data);
        if (response.data.imageName) {
          fetchImage();
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    const fetchImage = async () => {
      const response = await axios.get(
        `http://localhost:8080/api/product/${id}/image`,
        { responseType: "blob" }
      );
      setImageUrl(URL.createObjectURL(response.data));
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    alert("Product added to cart successfully!");
  };

  const handleAddToWishlist = () => {
    alert("Product added to wishlist!");
  };

  const handleCompare = () => {
    alert("Product added to comparison!");
  };

  if (!product) {
    return (
      <div className="content">
        <div className="loading">
          <h3>Loading Product...</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="content">
      <div className="containers">
        <div style={{ display: "flex", gap: "3rem", alignItems: "flex-start" }}>
          <div className="left-column">
            <img
              src={imageUrl}
              alt={product.name}
              style={{ 
                width: "100%", 
                maxWidth: "500px",
                borderRadius: "12px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
              }}
            />
          </div>

          <div className="right-column">
            <div className="product-description">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ 
                  fontSize: "0.9rem", 
                  fontWeight: '600',
                  color: '#2563eb',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {product.category}
                </span>
                <div style={{ 
                  fontSize: "0.8rem", 
                  color: '#6b7280',
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span>⭐ 4.5 (128 reviews)</span>
                </div>
              </div>
              
              <h1 style={{ 
                fontSize: "2.5rem", 
                marginBottom: "0.5rem",
                textTransform: 'capitalize', 
                letterSpacing: '1px',
                color: '#1f2937'
              }}>
                {product.name}
              </h1>
              
              <p style={{ 
                fontSize: "1.1rem",
                color: '#6b7280',
                marginBottom: "2rem",
                fontWeight: '500'
              }}>
                {product.brand}
              </p>
              
              <div style={{ marginBottom: "2rem" }}>
                <h4 style={{ 
                  fontSize: "1.2rem",
                  color: '#1f2937',
                  marginBottom: "1rem"
                }}>
                  Product Description
                </h4>
                <p style={{ 
                  lineHeight: '1.6',
                  color: '#6b7280'
                }}>
                  {product.description}
                </p>
              </div>
            </div>

            <div className="product-price">
              <div style={{ marginBottom: "2rem" }}>
                <span style={{ 
                  fontSize: "3rem", 
                  fontWeight: "800",
                  color: '#2563eb'
                }}>
                  ₹{product.price}
                </span>
              </div>
              
              <div style={{ 
                display: 'flex',
                gap: '1rem',
                marginBottom: "2rem"
              }}>
                <button
                  className={`cart-btn ${
                    !product.productAvailable ? "disabled-btn" : ""
                  }`}
                  onClick={handleAddToCart}
                  disabled={!product.productAvailable}
                  style={{
                    flex: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  🛒 {product.productAvailable ? "Add to Cart" : "Out of Stock"}
                </button>
                
                <button
                  className="btn-secondary"
                  onClick={handleAddToWishlist}
                  style={{
                    flex: 1,
                    padding: "0.75rem 1rem",
                    fontSize: "1rem",
                    backgroundColor: "#f3f4f6",
                    color: "#1f2937",
                    border: "2px solid #e5e7eb",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: '600',
                    transition: 'all 0.2s ease'
                  }}
                >
                  ♡ Wishlist
                </button>
              </div>
              
              <div style={{ 
                padding: '1rem',
                backgroundColor: '#f3f4f6',
                borderRadius: '8px',
                marginBottom: "2rem"
              }}>
                <h6 style={{ 
                  margin: 0,
                  color: '#1f2937',
                  fontWeight: '600'
                }}>
                  Stock Available:{" "}
                  <span style={{ 
                    color: product.stockQuantity > 0 ? "#059669" : "#dc2626", 
                    fontWeight: "bold" 
                  }}>
                    {product.stockQuantity} units
                  </span>
                </h6>
              </div>

              <div style={{ 
                display: 'flex',
                gap: '1rem',
                marginBottom: "2rem"
              }}>
                <button
                  className="btn-secondary"
                  onClick={handleCompare}
                  style={{
                    flex: 1,
                    padding: "0.75rem 1rem",
                    fontSize: "1rem",
                    backgroundColor: "#f3f4f6",
                    color: "#1f2937",
                    border: "2px solid #e5e7eb",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: '600',
                    transition: 'all 0.2s ease'
                  }}
                >
                  ⚖️ Compare
                </button>
                
                <button
                  className="btn-secondary"
                  onClick={() => navigate('/cart')}
                  style={{
                    flex: 1,
                    padding: "0.75rem 1rem",
                    fontSize: "1rem",
                    backgroundColor: "#f3f4f6",
                    color: "#1f2937",
                    border: "2px solid #e5e7eb",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: '600',
                    transition: 'all 0.2s ease'
                  }}
                >
                  🛒 View Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProduct;
