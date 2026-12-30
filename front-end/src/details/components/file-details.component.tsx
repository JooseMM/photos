import type { Photo } from "@/home/models/photo.models";
import { File } from "lucide-react";

interface Props {
  photo: Photo;
  className: string;
}
export function FileDetails({
  photo: { format: rawFormat, id, createdAt, sizeMb },
  className,
}: Props) {
  const format = rawFormat.slice(1).toUpperCase();
  return (
    <article
      className={`rounded outline outline-secondary-outline bg-white p-5 ${className ?? ""}`}
    >
      <div className="flex items-center gap-4 pb-2 pl-2 border-b border-secondary-outline">
        <File size={18} />
        <p className="font-display text-lg font-semibold">
          Detalles de archivo
        </p>
      </div>
      <div className="flex flex-col gap-2 text-sm my-4">
        <p className="text-secondary-foreground font-sans font-semibold leading-4">ID</p>
        <p className="font-display text-primary-foreground leading-4">{id}</p>
      </div>
      <ul className="grid grid-cols-2 | min-[400px]:grid-cols-3">
        <li className="flex flex-col gap-2 text-sm mt-4">
          <p className="text-secondary-foreground font-sans font-semibold leading-4">
            Tamaño
          </p>
          <p className="font-display text-primary-foreground leading-4">
            {sizeMb.toFixed(2)} MB
          </p>
        </li>

        <li className="flex flex-col gap-2 text-sm mt-4">
          <p className="text-secondary-foreground font-sans font-semibold leading-4">
            Formato
          </p>
          <p className="font-display text-primary-foreground leading-4">
            {format}
          </p>
        </li>

        <li className="flex flex-col gap-2 text-sm mt-4">
          <p className="text-secondary-foreground font-sans font-semibold leading-4">
            Fecha
          </p>
          <p className="font-display text-primary-foreground leading-4">
            {createdAt.toLocaleDateString()}
          </p>
        </li>
      </ul>
    </article>
  );
}
