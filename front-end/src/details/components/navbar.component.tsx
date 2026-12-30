import type { SupportedFormats } from "@/home/models/photo.models";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

interface Props {
  id?: string;
  format?: SupportedFormats;
}
export function Navbar({ id, format: rawFormat }: Props) {
  const format = rawFormat && rawFormat.slice(1).toUpperCase();
  const navigate = useNavigate();

  return (
    <header className="flex p-4 gap-4 items-center w-full bg-primary-surface border-b border-secondary-outline">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="transition duration-300 ease-in-out bg-white p-4 rounded-lg outline-1 outline-secondary-outline text-primary-foreground | lg:hover:cursor-pointer lg:hover:bg-primary-light/30 lg:hover:outline-primary-dark/40"
      >
        <ArrowLeft size={20} />
      </button>
      <div className="flex flex-col gap-1">
        <p className="font-display text-lg font-bold text-primary-foreground leading-4">
          {id ?? "N/A"}
        </p>
        <p className="font-mono text-primary-dark leading-4 font-medium">
          {format ?? "Desconocido"}
        </p>
      </div>
    </header>
  );
}
