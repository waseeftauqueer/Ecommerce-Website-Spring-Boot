import React, { useEffect, useState } from "react";
import Home from "./Home"
import axios from "axios";
// import { json } from "react-router-dom";
// import { BiSunFill, BiMoon } from "react-icons/bi";

const Navbar = ({ onSelectCategory, onSearch, isAdmin, onToggleMode }) => {
  const getInitialTheme = () => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme ? storedTheme : "light-theme";
  };
  const [selectedCategory, setSelectedCategory] = useState("");
  const [theme, setTheme] = useState(getInitialTheme());
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showSearchResults,setShowSearchResults] = useState(false)
  
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (value) => {
    try {
      const response = await axios.get("http://localhost:8080/api/products");
      setSearchResults(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleChange = async (value) => {
    setInput(value);
    if (value.length >= 1) {
      setShowSearchResults(true)
    try {
      const response = await axios.get(
        `http://localhost:8080/api/products/search?keyword=${value}`
      );
      setSearchResults(response.data);
      setNoResults(response.data.length === 0);
      console.log(response.data);
    } catch (error) {
      console.error("Error searching:", error);
    }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    onSelectCategory(category);
  };
  
  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const categories = [
    "Laptop",
    "Headphone",
    "Mobile",
    "Electronics",
    "Toys",
    "Fashion",
  ];

  return (
    <>
      <header>
        <nav className="navbar navbar-expand-lg fixed-top">
          <div className="container-fluid">
            {/* Logo */}
            <a className="navbar-brand" href="/">
              <span style={{ 
                fontSize: '1.8rem', 
                fontWeight: '800',
                background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                GoldenMart
              </span>
            </a>

            {/* Mobile Toggle */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
              style={{
                border: 'none',
                padding: '0.5rem',
                borderRadius: '8px',
                backgroundColor: '#f3f4f6'
              }}
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              {/* Navigation Links */}
              <ul className="navbar-nav me-auto mb-2 mb-lg-0" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem',
                marginRight: '2rem'
              }}>
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="/">
                    <span style={{ 
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      backgroundColor: '#2563eb',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      display: 'inline-block'
                    }}>
                      Home
                    </span>
                  </a>
                </li>
                {isAdmin && (
                  <li className="nav-item">
                    <a className="nav-link" href="/add_product">
                      <span style={{ 
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        backgroundColor: '#f3f4f6',
                        color: '#1f2937',
                        fontWeight: '500',
                        fontSize: '0.9rem',
                        transition: 'all 0.2s ease',
                        display: 'inline-block'
                      }}>
                        Add Product
                      </span>
                    </a>
                  </li>
                )}

                {/* Categories Dropdown */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="/"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ 
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      backgroundColor: '#f3f4f6',
                      color: '#1f2937',
                      fontWeight: '500',
                      fontSize: '0.9rem',
                      border: 'none',
                      display: 'inline-block'
                    }}
                  >
                    Categories
                  </a>

                  <ul className="dropdown-menu">
                    {categories.map((category) => (
                      <li key={category}>
                        <button
                          className="dropdown-item"
                          onClick={() => handleCategorySelect(category)}
                          style={{
                            padding: '0.75rem 1rem',
                            borderRadius: '8px',
                            margin: '0.25rem',
                            border: 'none',
                            backgroundColor: 'transparent',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>

              {/* Right Side Elements */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1.5rem',
                flexWrap: 'nowrap'
              }}>
                {/* Mode Toggle */}
                <button 
                  className="mode-btn" 
                  onClick={onToggleMode}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    border: '2px solid #e5e7eb',
                    backgroundColor: isAdmin ? '#dc2626' : '#059669',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    flexShrink: 0
                  }}
                >
                  {isAdmin ? '👤 User Mode' : '⚙️ Admin Mode'}
                </button>

                {/* Theme Toggle */}
                <button 
                  className="theme-btn" 
                  onClick={() => toggleTheme()}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    border: '2px solid #e5e7eb',
                    backgroundColor: '#f3f4f6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontSize: '1.1rem',
                    color: '#6b7280',
                    flexShrink: 0
                  }}
                >
                  {theme === "dark-theme" ? "🌙" : "☀️"}
                </button>

                {/* Cart */}
                <a href="/cart" className="nav-link" style={{ flexShrink: 0 }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    backgroundColor: '#f3f4f6',
                    color: '#1f2937',
                    fontWeight: '500',
                    fontSize: '0.9rem',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap'
                  }}>
                    🛒 Cart
                  </div>
                </a>

                {/* Search Bar */}
                <div style={{ position: 'relative', width: '300px', flexShrink: 0 }}>
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search products..."
                    aria-label="Search"
                    value={input}
                    onChange={(e) => handleChange(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                    style={{
                      borderRadius: '25px',
                      padding: '0.75rem 1rem 0.75rem 2.5rem',
                      border: '2px solid #e5e7eb',
                      backgroundColor: '#f9fafb',
                      fontSize: '0.9rem',
                      backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%236b7280\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z\' /%3E%3C/svg%3E")',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: '12px center',
                      backgroundSize: '16px'
                    }}
                  />
                  
                  {/* Search Results Dropdown */}
                  {showSearchResults && (
                    <ul className="list-group" style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      right: 0,
                      zIndex: 1000,
                      marginTop: '0.5rem',
                      borderRadius: '12px',
                      border: '1px solid #e5e7eb',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                      backgroundColor: 'white'
                    }}>
                      {searchResults.length > 0 ? (  
                        searchResults.map((result) => (
                          <li key={result.id} className="list-group-item" style={{
                            padding: '0.75rem 1rem',
                            border: 'none',
                            borderBottom: '1px solid #f3f4f6',
                            backgroundColor: 'transparent',
                            transition: 'all 0.2s ease'
                          }}>
                            <a href={`/product/${result.id}`} className="search-result-link" style={{
                              textDecoration: 'none',
                              color: '#1f2937',
                              fontWeight: '500',
                              display: 'block'
                            }}>
                              {result.name}
                            </a>
                          </li>
                        ))
                      ) : (
                        noResults && (
                          <li style={{
                            padding: '1rem',
                            textAlign: 'center',
                            color: '#6b7280',
                            fontStyle: 'italic',
                            backgroundColor: '#f9fafb',
                            borderRadius: '12px'
                          }}>
                            No products found
                          </li>
                        )
                      )}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
