import React, { useEffect, useState } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  message,
  Table,
  Popconfirm,
  Modal,
  Form,
  Input,
} from 'antd';
import axios from 'axios';
import { getToken } from '../utils/auth';
import { getAllProducts, deleteProduct, addProduct } from '../api/productApi';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ users: 0, products: 0, orders: 0 });
  const [products, setProducts] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const token = getToken();

  //  Fetch dashboard stats
  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(res.data);
    } catch (err) {
      console.error(err);
      message.error('Failed to fetch dashboard data (unauthorized?)');
    }
  };

  //  Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await getAllProducts();
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      message.error('Failed to fetch products');
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await deleteProduct(id, token);
      message.success('Product deleted successfully');
      fetchProducts();
      fetchStats();
    } catch (err) {
      message.error('Failed to delete product');
    }
  };

  //  Add product (via modal form)
  const handleAddProduct = async (values) => {
    try {
      await addProduct(values, token);
      message.success(' Product added successfully!');
      setIsModalVisible(false);
      form.resetFields();
      fetchProducts();
      fetchStats();
    } catch (error) {
      message.error(error.response?.data?.error || 'Failed to add product');
    }
  };

  useEffect(() => {
    fetchStats();
    fetchProducts();
  }, []);

  //  Table columns
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      render: (price) => `₹${price}`,
    },
    {
      title: 'Actions',
      render: (_, record) => (
        <Popconfirm
          title="Are you sure you want to delete this product?"
          onConfirm={() => handleDelete(record.id)}
        >
          <Button danger>Delete</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <div style={{ padding: '40px' }}>
      <h2>📊 Admin Dashboard</h2>

      <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
        <Col span={8}>
          <Card title="👤 Total Users" bordered={false}>
            <h2>{stats.users}</h2>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="🛒 Total Products" bordered={false}>
            <h2>{stats.products}</h2>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="📦 Total Orders" bordered={false}>
            <h2>{stats.orders}</h2>
          </Card>
        </Col>
      </Row>

      {/*  Add Product Button */}
      <div style={{ textAlign: 'right', marginTop: 30 }}>
        <Button type="primary" onClick={() => setIsModalVisible(true)}>
          ➕ Add Product
        </Button>
      </div>

      {/*  Product List */}
      <Card title="📦 Product List" style={{ marginTop: 30 }}>
        <Table
          dataSource={products}
          columns={columns}
          rowKey="id"
          pagination={false}
        />
      </Card>

      {/*Add Product Modal */}
      <Modal
        title="🛍️ Add New Product"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        centered
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddProduct}
          style={{ marginTop: 10 }}
        >
          <Form.Item
            label="Product Name"
            name="name"
            rules={[{ required: true, message: 'Please enter product name' }]}
          >
            <Input placeholder="Enter product name" />
          </Form.Item>

          <Form.Item
            label="Price"
            name="price"
            rules={[{ required: true, message: 'Please enter product price' }]}
          >
            <Input type="number" placeholder="Enter price" />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <Input.TextArea rows={3} placeholder="Enter description" />
          </Form.Item>

          <Form.Item label="Image URL" name="imageUrl">
            <Input placeholder="Paste image link" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Add Product
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
