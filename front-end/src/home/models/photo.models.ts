export interface PhotoResponse {
  id: string;
  url: string;
  createdAt: string;
}

export type Photo = Omit<PhotoResponse, "createdAt"> & {
  createdAt: Date;
};

export interface PhotoGroupItem {
  key: number;
  label: string;
  photos: Photo[];
}
