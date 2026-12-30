import { useParams } from "react-router";
import { Navbar } from "./components/navbar.component";
import { useEffect, useState } from "react";
import { photoAdapter } from "@/home/adapters/photos.adapter";
import { type Photo, type PhotoResponse } from "@/home/models/photo.models";
import type { ApiResponse } from "@/home/models/response.models";
import { PhotoViewer } from "./components/photo-viewer.component";
import { FileDetails } from "./components/file-details.component";
import { PhotoActions } from "./components/photo-actions.component";

export function Details() {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [_err, setErr] = useState<string | undefined>(undefined);
  const [photo, setPhoto] = useState<Photo | undefined>();

  useEffect(() => {
    const controller = new AbortController();

    setIsLoading(true);
    setErr(undefined);

    async function loadPhotos() {
      try {
        const url = new URL(`photos/${id}`, "http://localhost:8000");

        const response = await fetch(url);
        const { data: rawData }: ApiResponse<PhotoResponse> =
          await response.json();
        const data = photoAdapter(rawData);
        setPhoto(data);
        setErr(undefined);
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
    }

    loadPhotos();
    return () => controller.abort();
  }, [id]);

  return (
    <div className="flex bg-primary-surface flex-col h-full w-full overflow-x-clip gap-y-4 pb-4">
      <Navbar id={photo?.id} format={photo?.format} />
      <PhotoViewer
        className="flex-1 shrink-0 mx-4 h-[40dvh]"
        src={photo?.url}
      />
      {photo && <FileDetails photo={photo} className="mx-4" />}
      {photo && <PhotoActions photo={photo} className="mx-4" />}
    </div>
  );
}
