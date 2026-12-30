import {
  type Photo,
  type PhotoGroupItem,
  type PhotoResponse,
} from "../models/photo.models";

export function photoAdapter({
  id,
  url,
  createdAt,
  format,
  sizeMb,
}: PhotoResponse): Photo {
  if (format !== ".png" && format !== ".jpg")
    throw new Error("ERROR: unsupported format");

  return {
    id,
    url,
    sizeMb,
    format: format,
    createdAt: new Date(createdAt),
  };
}

export function groupPhotosByDate(photos: Photo[]): PhotoGroupItem[] {
  const dictionary = new Map<string, Photo[]>();

  photos.forEach((p) => {
    const key = p.createdAt.toISOString().split("T")[0];

    if (!key) throw new Error("Invalid creation date.");

    if (dictionary.has(key)) {
      dictionary.get(key)?.push(p);
      return;
    }

    dictionary.set(key, [p]);
  });

  const result: PhotoGroupItem[] = [];

  const iterator = dictionary.entries();
  let current = iterator.next();
  while (!current.done) {
    const [key, photos] = current.value;

    const label =
      photos[0]?.createdAt.toLocaleDateString()?.replaceAll("/", "-") ??
      "Desconocido";

    result.push({
      key,
      photos,
      label,
      totalSizeMb: photos.reduce((total, photo) => total + photo.sizeMb, 0),
    });

    current = iterator.next();
  }

  return result;
}
