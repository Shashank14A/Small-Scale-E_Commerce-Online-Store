import React, { useState } from 'react';
import { Form, Input, Button, message, Card } from 'antd';
import { addProduct } from '../api/productApi';
import { getToken } from '../utils/auth';

const AddProduct = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      setLoading(true);
      const token = getToken();
      await addProduct(values, token);
      message.success(' Product added successfully!');
      form.resetFields();
    } catch (error) {
      message.error(error.response?.data?.error || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card
      title="Add New Product 🛍️"
      style={{ maxWidth: 500, margin: '40px auto' }}
    >
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Product Name"
          name="name"
          rules={[{ required: true, message: 'Please enter product name' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Price"
          name="price"
          rules={[{ required: true, message: 'Please enter price' }]}
        >
          <Input type="number" />
        </Form.Item>

        <Form.Item label="Description" name="description">
          <Input.TextArea rows={3} />
        </Form.Item>

        <Form.Item label="Image URL" name="imageUrl">
          <Input />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Add Product
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default AddProduct;
