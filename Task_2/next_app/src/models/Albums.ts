// src/models/Albums.ts
export interface IAlbum {
  userId: number;
  id: number;
  title: string;
}

export type Albums = IAlbum[];