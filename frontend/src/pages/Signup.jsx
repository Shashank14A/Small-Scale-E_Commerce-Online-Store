import React from "react";
import { Form, Input, Button, Card } from "antd";
import { registerUser } from "../api/authApi";

const Register = () => {
  const onFinish = async (values) => {
    try {
      await registerUser(values);
      alert("User registered!");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Card title="Register" style={{ width: 400, margin: "150px auto" }}>
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="email" label="Email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true }]}
        >
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>
          Register
        </Button>
      </Form>
    </Card>
  );
};

export default Register;
