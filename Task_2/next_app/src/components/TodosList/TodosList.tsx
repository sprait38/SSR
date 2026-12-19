// src/components/TodosList/TodosList.tsx
import { Space } from "antd";
import { FC } from "react";
import Api from "@/api/api";
import Todo from "../Todo/Todo";

const TodosList: FC = async () => {
  const data = await Api.getTodos();

  return (
    <Space direction="vertical" size="middle" style={{ display: "flex", width: "100%" }}>
      {data.map((todo) => (
        <Todo todo={todo} key={todo.id} />
      ))}
    </Space>
  );
};

export default TodosList;