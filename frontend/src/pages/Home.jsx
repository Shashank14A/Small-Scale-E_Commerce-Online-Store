import React from 'react';
import { Layout, Typography, Button, Row, Col, Card } from 'antd';
import { useNavigate } from 'react-router-dom';

const { Content } = Layout;
const { Title, Paragraph } = Typography;

const Home = () => {
  const navigate = useNavigate();

  return (
    <Layout
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #001529 0%, #1890ff 100%)',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
      }}
    >
      <Content>
        <Row justify="center">
          <Col xs={24} sm={20} md={16} lg={12}>
            <Card
              bordered={false}
              style={{
                textAlign: 'center',
                borderRadius: '16px',
                padding: '40px',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                color: '#fff',
              }}
            >
              <Title level={2} style={{ color: '#fff' }}>
                🏡 Welcome to Our Store
              </Title>
              <Paragraph
                style={{
                  color: '#f0f0f0',
                  fontSize: '16px',
                  marginTop: '10px',
                }}
              >
                Explore a variety of amazing products. Please log in or sign up
                to continue shopping.
              </Paragraph>

              <div style={{ marginTop: '30px' }}>
                <Button
                  type="primary"
                  size="large"
                  onClick={() => navigate('/login')}
                  style={{
                    marginRight: '10px',
                    backgroundColor: '#1890ff',
                    borderColor: '#1890ff',
                    borderRadius: '8px',
                  }}
                >
                  🔑 Login
                </Button>
                <Button
                  size="large"
                  onClick={() => navigate('/register')}
                  style={{
                    borderRadius: '8px',
                    borderColor: '#fff',
                    color: 'red',
                  }}
                >
                  📝 Signup
                </Button>
              </div>
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Home;
