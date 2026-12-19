// src/components/Album/Album.tsx
import { FC } from "react";
import Api from "@/api/api";
import "./index.css";

type Props = {
  albumId: number;
};

const Album: FC<Props> = async ({ albumId }: Props) => {
  const data = await Api.getPhotos(albumId);

  return (
    <div className="album-container">
      {data.map((photo) => (
        <div className="photo-container" key={photo.id}>
          <img src={photo.url} alt={photo.title} className="photo-img" />
        </div>
      ))}
    </div>
  );
};

export default Album;