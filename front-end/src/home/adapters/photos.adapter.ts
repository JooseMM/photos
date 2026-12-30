import type {
  Photo,
  PhotoGroupItem,
  PhotoResponse,
} from "../models/photo.models";

export function photoAdapter({ id, url, createdAt }: PhotoResponse): Photo {
  return {
    id,
    url,
    createdAt: new Date(createdAt),
  };
}

export function groupPhotosByDate(photos: Photo[]): PhotoGroupItem[] {
  const dictionary = new Map<number, Photo[]>();

  photos.forEach((p) => {
    const key = p.createdAt.getTime();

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

    const label = new Intl.DateTimeFormat("es-CL", {
      dateStyle: "full",
    }).format(photos[0]?.createdAt ?? new Date(key));

    result.push({ key, photos, label });

    current = iterator.next();
  }

  return result;
}
