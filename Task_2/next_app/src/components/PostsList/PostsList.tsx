// src/components/PostsList/PostsList.tsx
import { Space } from "antd";
import { FC } from "react";
import Post from "../Post/Post";
import Api from "@/api/api";

const PostsList: FC = async () => {
  const data = await Api.getPosts();

  return (
    <Space direction="vertical" size="middle" style={{ display: "flex", width: "100%" }}>
      {data.map((post) => (
        <Post post={post} key={post.id} />
      ))}
    </Space>
  );
};

export default PostsList;