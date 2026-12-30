import type { Photo } from "@/home/models/photo.models";
import { Download, Share2 } from "lucide-react";

interface Props {
  photo: Photo;
  className: string;
}
export function PhotoActions({ photo, className }: Props) {
  const handleDownload = () => {};
  const handleShare = () => {};
  return (
    <div
      className={`flex gap-4 items-center text-primary-foreground ${className}`}
    >
      <button
        type="button"
        className="font-sans bg-white font-semibold w-full py-4 rounded gap-4 flex justify-center items-center outline outline-secondary-outline | lg:cursor-pointer"
        onClick={handleDownload}
      >
        <Share2 size={20} className="text-primary-dark" />
        <p className="hidden min-[400px]:inline">Compartir</p>
      </button>

      <button
        type="button"
        className="font-sans bg-primary-light text-[#174567] font-semibold w-full py-4 rounded gap-4 flex justify-center items-center outline outline-primary-dark/70 | lg:cursor-pointer"
        onClick={handleShare}
      >
        <Download size={20} />
        <p className="hidden min-[400px]:inline">Descargar</p>
      </button>
    </div>
  );
}
