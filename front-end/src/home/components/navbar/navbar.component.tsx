import { Loader, Server, Upload } from "lucide-react";
import { useNavbar } from "./navbar.hook";

interface Props {
  totalStorageGB: number;

  onFilesSaved: () => void;
  updateUploadProgress: (number: number | null) => void;
}
export function Navbar({
  totalStorageGB,
  onFilesSaved,
  updateUploadProgress,
}: Props) {
  const { isUploadInProgress, handleUploadFiles, handleClick, fileInputRef } =
    useNavbar({
      onFilesSaved,
      updateUploadProgress,
    });

  return (
    <header className="flex justify-between p-4 w-full border-b border-secondary-outline">
      <div className="flex w-fit gap-4 items-center">
        <div className="bg-primary-light text-primary-dark p-3 rounded-lg">
          <Server size={20} />
        </div>
        <div className="flex flex-col gap-y-0.5">
          <p className="font-display text-lg font-bold text-primary-foreground leading-4">
            Almacenamiento
          </p>
          <p className="font-mono text-primary-dark leading-4 font-medium">
            Local · <span>{totalStorageGB} GB</span>
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={handleClick}
        className="transition duration-300 ease-in-out bg-white p-4 rounded-lg outline-1 outline-secondary-outline text-primary-foreground | lg:hover:cursor-pointer lg:hover:bg-primary-light/30 lg:hover:outline-primary-dark/40"
      >
        {isUploadInProgress ? (
          <Loader
            className="animate-spin mx-auto"
            size={20}
            style={{ animationDuration: "1.5s" }}
          />
        ) : (
          <Upload size={20} />
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.png,image/png"
          multiple
          onChange={handleUploadFiles}
          className="hidden"
        />
      </button>
    </header>
  );
}
