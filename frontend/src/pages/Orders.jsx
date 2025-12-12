import React, { useEffect, useState } from 'react';
import { Card, Row, Col, message, Empty, Button, Popconfirm } from 'antd';
import { getUserOrders, cancelOrder } from '../api/orderApi';

const Orders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await getUserOrders();
      setOrders(res.data);
    } catch (err) {
      console.error(err);
      message.error('Failed to load your orders');
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = async (id) => {
    try {
      await cancelOrder(id);
      message.success('Order cancelled successfully');
      fetchOrders();
    } catch (err) {
      console.error(err);
      message.error('Failed to cancel order');
    }
  };

  if (orders.length === 0)
    return (
      <Empty
        description="No orders yet. Start shopping!"
        style={{ marginTop: 50 }}
      />
    );

  return (
    <div style={{ padding: '50px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: 30 }}>📦 My Orders</h1>

      <Row gutter={[24, 24]} justify="center">
        {orders.map((order) => (
          <Col key={order.id} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              cover={
                <img
                  alt={order.product.name}
                  src={order.product.imageUrl}
                  style={{
                    height: '220px',
                    objectFit: 'contain',
                    backgroundColor: '#f8f8f8',
                    borderRadius: '8px 8px 0 0',
                    padding: '10px',
                  }}
                />
              }
            >
              <h3>{order.product.name}</h3>
              <p>Price: ₹{order.product.price.toLocaleString()}</p>
              <p>Quantity: {order.quantity}</p>
              <p>Total: ₹{order.total.toLocaleString()}</p>
              <p>Ordered On: {new Date(order.createdAt).toLocaleString()}</p>

              <Popconfirm
                title="Cancel Order"
                description="Are you sure you want to cancel this order?"
                onConfirm={() => handleCancel(order.id)}
                okText="Yes"
                cancelText="No"
              >
                <Button danger block>
                  Cancel Order
                </Button>
              </Popconfirm>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Orders;
