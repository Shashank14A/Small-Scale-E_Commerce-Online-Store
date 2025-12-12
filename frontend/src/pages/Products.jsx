import React, { useState, useEffect } from "react";
import { Card, Row, Col, Button, Pagination, message } from "antd";
import axios from "axios";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { getToken } from "../utils/auth";

const { Meta } = Card;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // ✅ Fetch all products from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch(() => message.error("Failed to load products"));
  }, []);

  // ✅ Place order (Buy Now)
  const placeOrder = async (productId) => {
    try {
      const token = getToken();
      console.log("🟢 Sending order request for:", productId);
      const res = await axios.post(
        "http://localhost:5000/api/orders",
        { productId, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("✅ Order response:", res.data);
      message.success("Order placed successfully!");
    } catch (err) {
      console.error("❌ Order failed:", err.response?.data || err.message);
      message.error("Failed to place order");
    }
  };

  // ✅ Toggle description expansion
  const toggleDescription = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // ✅ Pagination logic
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedProducts = products.slice(startIndex, startIndex + pageSize);

  const handlePageChange = (page) => setCurrentPage(page);

  return (
    <div style={{ padding: "50px" }}>
      <h1 style={{ textAlign: "center", marginBottom: 30 }}>
        🛍️ Available Products
      </h1>

      <Row gutter={[24, 24]} justify="center">
        {paginatedProducts.map((product) => (
          <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              style={{
                height: "420px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
              cover={
                <img
                  alt={product.name}
                  src={product.imageUrl}
                  style={{
                    height: "220px",
                    objectFit: "contain",
                    backgroundColor: "#f8f8f8",
                    borderRadius: "8px 8px 0 0",
                    padding: "10px",
                  }}
                />
              }
            >
              <Meta
                title={product.name}
                description={`₹${product.price.toLocaleString()}`}
              />

              {/* Description with toggle */}
              <div style={{ marginTop: 10, flexGrow: 1 }}>
                {expanded[product.id] ? (
                  <p style={{ fontSize: "13px", color: "#555" }}>
                    {product.description}
                  </p>
                ) : (
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#555",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {product.description}
                  </p>
                )}

                <Button
                  type="link"
                  size="small"
                  onClick={() => toggleDescription(product.id)}
                  style={{ padding: 0 }}
                >
                  {expanded[product.id] ? "View Less" : "View More"}
                </Button>
              </div>

              {/* Buy button */}
              <Button
                type="primary"
                icon={<ShoppingCartOutlined />}
                block
                onClick={() => placeOrder(product.id)}
              >
                Buy Now
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Pagination */}
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={products.length}
          onChange={handlePageChange}
          showSizeChanger={false}
        />
      </div>
    </div>
  );
};

export default Products;
