// src/components/AlbumsList/AlbumsList.tsx
import { Flex } from "antd";
import { FC } from "react";
import Api from "@/api/api";
import Album from "../Album/Album";

const AlbumsList: FC = async () => {
  const data = await Api.getAlbums();

  return (
    <Flex wrap="wrap" gap="middle" justify="center" style={{ width: "100%" }}>
      {data.map((album) => (
        <Album albumId={album.id} key={album.id} />
      ))}
    </Flex>
  );
};

export default AlbumsList;