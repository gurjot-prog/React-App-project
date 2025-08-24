import React from "react";
import ReactDOM from "react-dom/client";

// Inline CSS styles
const styles = {
  container: {
    border: "1px solid black",
    padding: "20px",
    margin: "20px auto",
    maxWidth: "900px",
    textAlign: "center",
    backgroundColor: "#fff",
    color: "black",
  },
  heading: {
    marginBottom: "20px",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "15px",
    width: "200px",
    backgroundColor: "#fff",
    color: "black",
    textAlign: "center",
  },
  cardTitle: {
    marginBottom: "10px",
  },
};

// ProductCard component
const ProductCard = ({ name, price, status }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>{name}</h3>
      <p>Price: ${price}</p>
      <p>Status: {status}</p>
    </div>
  );
};

// Main App component
const App = () => {
  const products = [
    { name: "Wireless Mouse", price: 25.99, status: "In Stock" },
    { name: "Keyboard", price: 45.5, status: "Out of Stock" },
    { name: "Monitor", price: 199.99, status: "In Stock" },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Products List</h2>
      <div style={styles.cardContainer}>
        {products.map((product, index) => (
          <ProductCard
            key={index}
            name={product.name}
            price={product.price}
            status={product.status}
          />
        ))}
      </div>
    </div>
  );
};

// Render to the DOM
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
