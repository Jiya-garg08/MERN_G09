
import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const API_URL = "https://jsonplaceholder.typicode.com/posts";

  // TASK 1: GET - Fetch Products
  const fetchProducts = async () => {
    try {
      const response = await axios.get(API_URL);

      setProducts(response.data);

      setMessage("Products fetched successfully!");
      setMessageType("success");
    } catch (error) {
      setMessage("Error fetching products!");
      setMessageType("error");
    }
  };

  // TASK 2: POST - Add Product
  const addProduct = async () => {
    try {
      const newProduct = {
        title: "Wireless Headphones",
        body: "Bluetooth headphones with noise cancellation"
      };

      const response = await axios.post(API_URL, newProduct);

      // Add new product using spread operator
      setProducts((prevProducts) => [
        ...prevProducts,
        response.data
      ]);

      setMessage("Product added successfully!");
      setMessageType("success");
    } catch (error) {
      setMessage("Error adding product!");
      setMessageType("error");
    }
  };

  // TASK 3: PUT - Update Product
  const updateProduct = async () => {
    try {
      const updatedProduct = {
        title: "Updated Laptop",
        body: "Laptop with 16GB RAM and 512GB SSD"
      };

      const response = await axios.put(
        `${API_URL}/1`,
        updatedProduct
      );

      // Update product using map()
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === 1
            ? { ...product, ...response.data }
            : product
        )
      );

      setMessage("Product updated successfully!");
      setMessageType("success");
    } catch (error) {
      setMessage("Error updating product!");
      setMessageType("error");
    }
  };

  // TASK 4: DELETE - Delete Product
  const deleteProduct = async () => {
    try {
      await axios.delete(`${API_URL}/1`);

      // Remove product using filter()
      setProducts((prevProducts) =>
        prevProducts.filter((product) => product.id !== 1)
      );

      setMessage("Product deleted successfully!");
      setMessageType("success");
    } catch (error) {
      setMessage("Error deleting product!");
      setMessageType("error");
    }
  };

  return (
    <div className="container">
      <div className="product-card">

        <h2>Product Management System</h2>

        <p className="subtitle">SAMPLE UI DESIGN</p>

        {/* CRUD Buttons */}
        <div className="button-group">
          <button className="fetch-btn" onClick={fetchProducts}>
            Fetch Products
          </button>

          <button className="add-btn" onClick={addProduct}>
            Add Product
          </button>

          <button className="update-btn" onClick={updateProduct}>
            Update Product
          </button>

          <button className="delete-btn" onClick={deleteProduct}>
            Delete Product
          </button>
        </div>

        {/* Success/Error Message */}
        {message && (
          <p className={`message ${messageType}`}>
            {message}
          </p>
        )}

        {/* Product List */}
        <h3>Product List</h3>

        <div className="product-list">
          {products.length === 0 ? (
            <p>No products available. Click Fetch Products.</p>
          ) : (
            products.map((product) => (
              <div className="product-item" key={product.id}>
                <p>
                  <strong>ID:</strong> {product.id}
                </p>

                <p>
                  <strong>Product Name:</strong> {product.title}
                </p>

                <p>
                  <strong>Description:</strong> {product.body}
                </p>
              </div>
            ))
          )}
        </div>

        <p className="footer">
          Illustrative output. Actual API data will differ.
        </p>

      </div>
    </div>
  );
}

export default App;
