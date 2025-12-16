import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getTodoById } from "../../store/redux/reduxasync";
import { Card, Typography, Spin, Row, Col, Tag } from "antd";

const { Title, Text } = Typography;

const AboutById = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentTodo } = useSelector((state) => state.async);

  useEffect(() => {
    if (id) {
      dispatch(getTodoById(id));
    }
  }, [id, dispatch]);

  if (!currentTodo) {
    return (
      <Row justify="center" style={{ padding: 50 }}>
        <Spin size="large" />
      </Row>
    );
  }

  return (
    <Row justify="center" style={{ padding: 20 }}>
      <Col xs={24} sm={20} md={16} lg={12}>
        <Card
          hoverable
          style={{
            borderRadius: 12,
            boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
            textAlign: "center",
          }}
        >
          {currentTodo.image && (
            <img
              src={currentTodo.image}
              alt={currentTodo.name}
              style={{
                width: "100%",
                maxHeight: 500,
                objectFit: "cover",
                borderRadius: 12,
                marginBottom: 20,
              }}
            />
          )}

          <Title level={3}>{currentTodo.name}</Title>
          <Text strong>Status: </Text>
          {currentTodo.status ? (
            <Tag color="green">Active</Tag>
          ) : (
            <Tag color="volcano">Inactive</Tag>
          )}
        </Card>
      </Col>
    </Row>
  );
};

export default AboutById;
