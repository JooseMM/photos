export interface ApiResponse<T> {
  status: number;
  date: T;
  message: string;
}

export interface PhotoResponse {
  id: string;
  url: string;
  createdAt: string;
}

export type Photo = Omit<PhotoResponse, "createdAt"> & {
  createdAt: Date;
};
