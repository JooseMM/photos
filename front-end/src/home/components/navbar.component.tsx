import { Server, Upload } from "lucide-react";

interface Props {
  onTogglePopup: () => void;
  totalStorageGB: number;
}
export function Navbar({ totalStorageGB: totalStorage, onTogglePopup }: Props) {
  return (
    <header className="flex justify-between p-4 w-full bg-primary-surface border-b border-secondary-outline">
      <div className="flex w-fit gap-4 items-center">
        <div className="bg-primary-light text-primary-dark p-3 rounded-lg">
          <Server size={20} />
        </div>
        <div className="flex flex-col gap-y-0.5">
          <p className="font-display text-lg font-bold text-primary-foreground leading-4">
            Almacenamiento
          </p>
          <p className="font-mono text-primary-dark leading-4 font-medium">
            Local · <span>{totalStorage} GB</span>
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onTogglePopup}
        className="transition duration-300 ease-in-out bg-transparent p-4 rounded-lg outline-1 outline-secondary-outline text-primary-foreground | lg:hover:cursor-pointer lg:hover:bg-primary-light/30 lg:hover:outline-primary-dark/40"
      >
        <Upload size={20} />
      </button>
    </header>
  );
}
