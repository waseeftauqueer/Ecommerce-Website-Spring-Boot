import React, { useContext, useState, useEffect } from "react";
import AppContext from "../Context/Context";
import axios from "axios";
import CheckoutPopup from "./CheckoutPopup";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(AppContext);
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [cartImage, setCartImage] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchImagesAndUpdateCart = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/products");
        const backendProductIds = response.data.map((product) => product.id);

        const updatedCartItems = cart.filter((item) => backendProductIds.includes(item.id));
        const cartItemsWithImages = await Promise.all(
          updatedCartItems.map(async (item) => {
            try {
              const response = await axios.get(
                `http://localhost:8080/api/product/${item.id}/image`,
                { responseType: "blob" }
              );
              const imageFile = await converUrlToFile(response.data, response.data.imageName);
              setCartImage(imageFile)
              const imageUrl = URL.createObjectURL(response.data);
              return { ...item, imageUrl };
            } catch (error) {
              console.error("Error fetching image:", error);
              return { ...item, imageUrl: "placeholder-image-url" };
            }
          })
        );
        setCartItems(cartItemsWithImages);
      } catch (error) {
        console.error("Error fetching product data:", error);
      }
    };

    if (cart.length) {
      fetchImagesAndUpdateCart();
    } else {
      setCartItems([]);
    }
  }, [cart]);

  useEffect(() => {
    const total = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotalPrice(total);
  }, [cartItems]);

  const converUrlToFile = async (blobData, fileName) => {
    const file = new File([blobData], fileName, { type: blobData.type });
    return file;
  }

  const handleIncreaseQuantity = (itemId) => {
    const newCartItems = cartItems.map((item) => {
      if (item.id === itemId) {
        if (item.quantity < item.stockQuantity) {
          return { ...item, quantity: item.quantity + 1 };
        } else {
          alert("Cannot add more than available stock");
        }
      }
      return item;
    });
    setCartItems(newCartItems);
  };

  const handleDecreaseQuantity = (itemId) => {
    const newCartItems = cartItems.map((item) =>
      item.id === itemId
        ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
        : item
    );
    setCartItems(newCartItems);
  };

  const handleRemoveFromCart = (itemId) => {
    removeFromCart(itemId);
    const newCartItems = cartItems.filter((item) => item.id !== itemId);
    setCartItems(newCartItems);
  };

  const handleCheckout = async () => {
    try {
      for (const item of cartItems) {
        const { imageUrl, imageName, imageData, imageType, quantity, ...rest } = item;
        const updatedStockQuantity = item.stockQuantity - item.quantity;
  
        const updatedProductData = { ...rest, stockQuantity: updatedStockQuantity };
  
        const cartProduct = new FormData();
        cartProduct.append("imageFile", cartImage);
        cartProduct.append(
          "product",
          new Blob([JSON.stringify(updatedProductData)], { type: "application/json" })
        );
  
        await axios
          .put(`http://localhost:8080/api/product/${item.id}`, cartProduct, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          })
          .then((response) => {
            console.log("Product updated successfully:", (cartProduct));
          })
          .catch((error) => {
            console.error("Error updating product:", error);
          });
      }
      clearCart();
      setCartItems([]);
      setShowModal(false);
    } catch (error) {
      console.log("error during checkout", error);
    }
  };

  return (
    <div className="content">
      <div className="shopping-cart">
        <div className="title">
          <h2 style={{ margin: 0, color: '#1f2937' }}>Shopping Cart</h2>
          <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280' }}>
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
        
        {cartItems.length === 0 ? (
          <div className="empty-state" style={{ padding: "3rem", textAlign: "center" }}>
            <div style={{ fontSize: '4rem', color: '#d1d5db', marginBottom: '1rem' }}>
              🛒
            </div>
            <h3 style={{ color: '#1f2937', marginBottom: '0.5rem' }}>Your cart is empty</h3>
            <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
              Looks like you haven't added any products to your cart yet.
            </p>
            <a 
              href="/" 
              style={{
                display: 'inline-block',
                padding: '0.75rem 1.5rem',
                backgroundColor: '#2563eb',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                transition: 'all 0.2s ease'
              }}
            >
              Continue Shopping
            </a>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} className="item">
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", flex: 1 }}>
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                      borderRadius: "8px"
                    }}
                  />
                  
                  <div className="description" style={{ flex: 1 }}>
                    <span style={{ 
                      display: "block",
                      fontWeight: "600",
                      color: "#1f2937",
                      fontSize: "1.1rem",
                      marginBottom: "0.25rem"
                    }}>
                      {item.name}
                    </span>
                    <span style={{ 
                      color: "#6b7280",
                      fontSize: "0.9rem"
                    }}>
                      {item.brand}
                    </span>
                  </div>
                </div>

                <div className="quantity" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <button
                    className="minus-btn"
                    type="button"
                    onClick={() => handleDecreaseQuantity(item.id)}
                    style={{
                      width: "32px",
                      height: "32px",
                      border: "1px solid #e5e7eb",
                      borderRadius: "6px",
                      backgroundColor: "white",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.2rem",
                      color: "#6b7280"
                    }}
                  >
                    -
                  </button>
                  
                  <input
                    type="text"
                    value={item.quantity}
                    readOnly
                    style={{
                      width: "50px",
                      textAlign: "center",
                      border: "1px solid #e5e7eb",
                      borderRadius: "6px",
                      padding: "0.5rem",
                      fontWeight: "600",
                      color: "#1f2937"
                    }}
                  />
                  
                  <button
                    className="plus-btn"
                    type="button"
                    onClick={() => handleIncreaseQuantity(item.id)}
                    style={{
                      width: "32px",
                      height: "32px",
                      border: "1px solid #e5e7eb",
                      borderRadius: "6px",
                      backgroundColor: "white",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.2rem",
                      color: "#6b7280"
                    }}
                  >
                    +
                  </button>
                </div>

                <div className="total-price" style={{ 
                  minWidth: "100px",
                  textAlign: "right",
                  fontWeight: "700",
                  color: "#2563eb",
                  fontSize: "1.1rem"
                }}>
                  ₹{item.price * item.quantity}
                </div>
                
                <button
                  className="remove-btn"
                  onClick={() => handleRemoveFromCart(item.id)}
                  style={{
                    border: "none",
                    backgroundColor: "transparent",
                    cursor: "pointer",
                    padding: "0.5rem",
                    borderRadius: "6px",
                    color: "#dc2626",
                    fontSize: "1.2rem",
                    transition: "all 0.2s ease"
                  }}
                >
                  🗑️
                </button>
              </div>
            ))}
            
            <div className="total" style={{
              padding: "2rem",
              backgroundColor: "#f3f4f6",
              borderTop: "1px solid #e5e7eb"
            }}>
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                marginBottom: "1.5rem"
              }}>
                <span style={{ fontSize: "1.5rem", fontWeight: "700", color: "#1f2937" }}>
                  Total:
                </span>
                <span style={{ fontSize: "2rem", fontWeight: "800", color: "#2563eb" }}>
                  ₹{totalPrice}
                </span>
              </div>
              
              <button
                onClick={() => setShowModal(true)}
                style={{
                  width: "100%",
                  padding: "1rem 2rem",
                  backgroundColor: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
      
      <CheckoutPopup
        show={showModal}
        handleClose={() => setShowModal(false)}
        cartItems={cartItems}
        totalPrice={totalPrice}
        handleCheckout={handleCheckout}
      />
    </div>
  );
};

export default Cart;
