import React, { useState, useEffect } from "react";
import { Table, Button, message } from "antd";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    message.success("Item removed");
  };

  const checkout = () => {
    message.success("Order placed successfully!");
    localStorage.removeItem("cart");
    setCart([]);
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Price", dataIndex: "price" },
    {
      title: "Action",
      render: (_, record) => (
        <Button danger onClick={() => removeItem(record.id)}>
          Remove
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h2>🛒 Your Cart</h2>
      <Table
        dataSource={cart}
        columns={columns}
        rowKey="id"
        pagination={false}
      />
      {cart.length > 0 && (
        <Button type="primary" onClick={checkout} style={{ marginTop: 20 }}>
          Checkout
        </Button>
      )}
    </div>
  );
};

export default Cart;
