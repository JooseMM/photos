export type SupportedFormats = ".png" | ".jpg";

export interface PhotoResponse {
  id: string;
  sizeMb: number;
  format: string;
  url: string;
  createdAt: string;
}

export type Photo = Omit<PhotoResponse, "createdAt" | "format"> & {
  createdAt: Date;
  format: SupportedFormats;
};

export interface PhotoGroupItem {
  key: string;
  label: string;
  totalSizeMb: number;
  photos: Photo[];
}
