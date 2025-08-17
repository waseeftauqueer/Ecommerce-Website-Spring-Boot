import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { useState } from "react";
import AppContext from "../Context/Context";
import axios from "../axios";
import UpdateProduct from "./UpdateProduct";

const Product = () => {
  const { id } = useParams();
  const { data, addToCart, removeFromCart, cart, refreshData } =
    useContext(AppContext);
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

  const deleteProduct = async () => {
    try {
      await axios.delete(`http://localhost:8080/api/product/${id}`);
      removeFromCart(id);
      console.log("Product deleted successfully");
      alert("Product deleted successfully");
      refreshData();
      navigate("/");
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleEditClick = () => {
    navigate(`/product/update/${id}`);
  };

  const handlAddToCart = () => {
    addToCart(product);
    alert("Product added to cart");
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
                <p style={{ 
                  fontSize: "0.8rem", 
                  color: '#6b7280',
                  margin: 0
                }}>
                  Listed: {new Date(product.releaseDate).toLocaleDateString()}
                </p>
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
              
              <button
                className={`cart-btn ${
                  !product.productAvailable ? "disabled-btn" : ""
                }`}
                onClick={handlAddToCart}
                disabled={!product.productAvailable}
                style={{
                  width: '100%',
                  marginBottom: "1.5rem"
                }}
              >
                {product.productAvailable ? "Add to Cart" : "Out of Stock"}
              </button>
              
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
            </div>
            
            <div className="update-button" style={{ 
              display: "flex", 
              gap: "1rem",
              marginTop: "2rem"
            }}>
              <button
                className="btn-primary"
                type="button"
                onClick={handleEditClick}
                style={{
                  flex: 1,
                  padding: "0.75rem 1.5rem",
                  fontSize: "1rem",
                  backgroundColor: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: '600',
                  transition: 'all 0.2s ease'
                }}
              >
                Update Product
              </button>
              
              <button
                type="button"
                onClick={deleteProduct}
                style={{
                  flex: 1,
                  padding: "0.75rem 1.5rem",
                  fontSize: "1rem",
                  backgroundColor: "#dc2626",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: '600',
                  transition: 'all 0.2s ease'
                }}
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;