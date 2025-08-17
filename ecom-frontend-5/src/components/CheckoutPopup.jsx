import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const CheckoutPopup = ({ show, handleClose, cartItems, totalPrice, handleCheckout }) => {
  return (
    <div className="checkoutPopup">
      <Modal show={show} onHide={handleClose} size="lg">
        <Modal.Header closeButton style={{ 
          backgroundColor: '#f3f4f6',
          borderBottom: '1px solid #e5e7eb'
        }}>
          <Modal.Title style={{ 
            color: '#1f2937',
            fontWeight: '700',
            fontSize: '1.5rem'
          }}>
            Order Summary
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: '2rem' }}>
          <div className="checkout-items">
            {cartItems.map((item) => (
              <div key={item.id} className="checkout-item" style={{ 
                display: 'flex', 
                marginBottom: '1.5rem',
                padding: '1rem',
                backgroundColor: '#f9fafb',
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  style={{ 
                    width: '80px', 
                    height: '80px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginRight: '1rem'
                  }} 
                />
                <div style={{ flex: 1 }}>
                  <h6 style={{ 
                    color: '#1f2937',
                    fontWeight: '600',
                    marginBottom: '0.5rem'
                  }}>
                    {item.name}
                  </h6>
                  <p style={{ 
                    color: '#6b7280',
                    marginBottom: '0.25rem',
                    fontSize: '0.9rem'
                  }}>
                    Brand: {item.brand}
                  </p>
                  <p style={{ 
                    color: '#6b7280',
                    marginBottom: '0.25rem',
                    fontSize: '0.9rem'
                  }}>
                    Quantity: {item.quantity}
                  </p>
                  <p style={{ 
                    color: '#2563eb',
                    fontWeight: '600',
                    fontSize: '1rem'
                  }}>
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              </div>
            ))}
            
            <div style={{ 
              marginTop: '2rem',
              padding: '1.5rem',
              backgroundColor: '#f3f4f6',
              borderRadius: '8px',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ 
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <h5 style={{
                  color: '#1f2937',
                  fontWeight: '700',
                  margin: 0
                }}>
                  Total Amount:
                </h5>
                <h5 style={{
                  color: '#2563eb',
                  fontWeight: '800',
                  fontSize: '1.5rem',
                  margin: 0
                }}>
                  ₹{totalPrice}
                </h5>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer style={{ 
          backgroundColor: '#f3f4f6',
          borderTop: '1px solid #e5e7eb',
          padding: '1.5rem'
        }}>
          <Button 
            variant="secondary" 
            onClick={handleClose}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#6b7280',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600'
            }}
          >
            Continue Shopping
          </Button>
          <Button 
            variant="primary" 
            onClick={handleCheckout}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#2563eb',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600'
            }}
          >
            Confirm Purchase
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CheckoutPopup;
