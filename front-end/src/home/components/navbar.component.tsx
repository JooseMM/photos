import { Loader, Server, Upload } from "lucide-react";
import { useRef, useState } from "react";
import type { ApiResponse } from "../models/response.models";
import { filesAdapter } from "@/details/adapters/upload.adapter";
import type { UploadResponse } from "@/details/models/upload-response.models";

interface Props {
  totalStorageGB: number;
  onFilesSave: () => void;
}
export function Navbar({ totalStorageGB: totalStorage, onFilesSave }: Props) {
  const fileInputRef: React.Ref<HTMLInputElement> | undefined = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [_err, setErr] = useState<string | null>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) {
      return;
    }

    const controller = new AbortController();

    setIsLoading(true);
    setErr(null);

    try {
      const url = new URL("photos", "http://localhost:8000");
      const body = filesAdapter(files);
      const response = await fetch(url, { method: "POST", body });
      const { data, status }: ApiResponse<UploadResponse> =
        await response.json();
      if (status >= 400) {
        setErr("No se pudo guardar archivos, por favor intentalo nuevamente.");
      } else if (data.failed.length > data.uploaded) {
        setErr(data.failed.join(""));
      } else {
        onFilesSave();
      }
    } catch (e: unknown) {
      if (e instanceof Error) {
        if (e.name === "AbortError") return;
        setErr(e instanceof Error ? e.message : "Failed to load photos");
      }
      console.log(e);
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }

    e.target.value = "";
  };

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
        onClick={handleClick}
        className="transition duration-300 ease-in-out bg-white p-4 rounded-lg outline-1 outline-secondary-outline text-primary-foreground | lg:hover:cursor-pointer lg:hover:bg-primary-light/30 lg:hover:outline-primary-dark/40"
      >
        {isLoading ? (
          <Loader
            className="animate-spin mx-auto"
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
          onChange={handleFileChange}
          className="hidden"
        />
      </button>
    </header>
  );
}
