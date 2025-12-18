import { useState } from "react";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const products = [
    { id: 1, name: "T-Shirt", price: 399 },
    { id: 2, name: "Shoes", price: 999 },
    { id: 3, name: "Watch", price: 1499 },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          padding: "15px 30px",
          background: "#222",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <h2>MyShop</h2>
        <h3>🛒 Cart: {cartCount}</h3>
      </nav>

      {/* Products */}
      <div style={{ padding: "30px" }}>
        <h2>Products</h2>

        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                width: "200px",
                borderRadius: "5px",
              }}
            >
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button
                onClick={() => setCartCount(cartCount + 1)}
                style={{
                  padding: "8px",
                  width: "100%",
                  background: "#000",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
