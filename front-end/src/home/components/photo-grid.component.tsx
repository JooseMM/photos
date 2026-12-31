import { Link } from "react-router";
import type { PhotoGroupItem } from "../models/photo.models";
import { Loader } from "lucide-react";

interface Props {
  photoGroup: PhotoGroupItem[];
  isLoadingPhotos: boolean;
}
export function PhotoGrid({ photoGroup, isLoadingPhotos }: Props) {
  return (
    <ul className="flex flex-col gap-2 pt-1 pb-4">
      {photoGroup.map((g) =>
        g ? (
          <li key={g.key} className="flex flex-col gap-2 font-mono">
            <div className="flex justify-between items-baseline px-4 | lg:justify-normal lg:gap-x-10">
              <p className="font-semibold capitalize text-lg">/{g.label}</p>
              <p className="text-sm text-primary-foreground/80">
                {g.photos.length} fotos · {g.totalSizeMb.toFixed(2)} MB
              </p>
            </div>
            <ul className="grid grid-cols-3 gap-1 | md:grid-cols-4 | lg:grid-cols-6">
              {g.photos.map((p) => (
                <li
                  key={p.id}
                  className="rounded bg-primary-surface overflow-clip"
                >
                  <Link to={`/${p.id}`} className="w-full h-full">
                    <img src={p.url} alt="unknown personal item" />
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ) : null,
      )}
      {isLoadingPhotos && (
        <li className="flex justify-center items-center w-full text-secondary-foreground mt-4">
          <Loader
            className="animate-spin"
            size={40}
            style={{ animationDuration: "1.5s" }}
          />
        </li>
      )}
    </ul>
  );
}
