import { Link } from "react-router";
import type { PhotoGroupItem } from "../models/photo.models";

interface Props {
  photoGroup: PhotoGroupItem[];
  isLoading: boolean;
}
export function PhotoGrid({ photoGroup, isLoading }: Props) {
  return (
    <section>
      {photoGroup.map((g) =>
        g ? (
          <div key={g.key} className="flex flex-col gap-2 font-mono">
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
          </div>
        ) : null,
      )}
      {isLoading && <p>Loading more pictures...</p>}
    </section>
  );
}
