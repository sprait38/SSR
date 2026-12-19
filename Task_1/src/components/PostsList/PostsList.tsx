import { Space } from "antd";
import { FC, useCallback, useEffect, useState } from "react";
import Post from "../Post/Post";
import Api from "../../api/api";
import { Posts } from "../../models";

const PostsList: FC = () => {
	const [data, setData] = useState<Posts>([]);

	const getData = useCallback(async (): Promise<void> => {
		const data = await Api.getPosts();
		setData(data);
	}, []);

	useEffect(() => {
		getData();
	}, [getData]);

	return (
		<Space direction="vertical" size="middle" style={{ display: "flex" }}>
			{data.map((post) => (
				<Post post={post} key={post.id} />
			))}
		</Space>
	);
};

export default PostsList;
