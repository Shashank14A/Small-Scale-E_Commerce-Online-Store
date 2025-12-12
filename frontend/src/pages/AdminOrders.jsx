import React, { useEffect, useState } from 'react';
import { Table, message } from 'antd';
import { getAllOrders } from '../api/orderApi';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getAllOrders();
        setOrders(res.data);
      } catch (err) {
        console.error(err);
        message.error('Failed to load admin orders');
      }
    };
    fetchOrders();
  }, []);

  const columns = [
    { title: 'Order ID', dataIndex: 'id' },
    { title: 'User', dataIndex: ['user', 'name'] },
    { title: 'Email', dataIndex: ['user', 'email'] },
    { title: 'Product', dataIndex: ['product', 'name'] },
    { title: 'Price', render: (r) => `₹${r.product.price.toLocaleString()}` },
    { title: 'Quantity', dataIndex: 'quantity' },
    { title: 'Total', render: (r) => `₹${r.total.toLocaleString()}` },
  ];

  return (
    <div style={{ padding: '40px' }}>
      <h1>📦 Admin Orders</h1>
      <Table
        columns={columns}
        dataSource={orders}
        rowKey="id"
        pagination={{ pageSize: 8 }}
      />
    </div>
  );
};

export default AdminOrders;
