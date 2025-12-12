import React from "react";
import { Card, Button } from "antd";
import { useNavigate } from "react-router-dom";
import { getUser } from "../utils/auth"; // assuming you store user info in local storage

const Dashboard = () => {
  const navigate = useNavigate();
  const user = getUser(); // fetch stored user info

  return (
    <div style={{ marginTop: 100, textAlign: "center" }}>
      <Card
        title="👤 Profile Details"
        bordered={false}
        style={{
          width: 400,
          margin: "0 auto",
          textAlign: "left",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <p>
          <strong>Name:</strong> {user?.name || "Guest User"}
        </p>
        <p>
          <strong>Email:</strong> {user?.email || "Not Available"}
        </p>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <Button
            type="primary"
            onClick={() => navigate("/profile")}
            style={{ margin: "5px" }}
          >
            ✏️ Edit Profile
          </Button>
          <Button
            danger
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}
            style={{ margin: "5px" }}
          >
            🚪 Logout
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
