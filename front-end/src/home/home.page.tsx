import { useEffect, useState } from "react";
import { Navbar } from "./components/navbar.component";
import { TimeFilter } from "./components/time-filter.component";
import { UsageBar } from "./components/usage-bar.component";
import {
  CURRENT_MONTH,
  CUSTOM_RANGE,
  type DateRange,
} from "./models/chip.models";
import { groupPhotosByDate, photoAdapter } from "./adapters/photos.adapter";
import type { ApiResponse } from "./models/response.models";
import type { PhotoGroupItem, PhotoResponse } from "./models/photo.models";
import { PhotoGrid } from "./components/photo-grid.component";
import { Images, Upload } from "lucide-react";

function getCurrentMonthRange(): DateRange {
  const now = new Date();

  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

  return {
    start,
    end,
  };
}

export function HomePage() {
  const [photoQuery, setPhotoQuery] = useState<{
    range?: DateRange;
    version: number;
  }>({ version: 1 });
  const [isLoading, setIsLoading] = useState(false);
  const [_err, setErr] = useState<string | undefined>(undefined);
  const [photoGroup, setPhotoGroup] = useState<PhotoGroupItem[]>([]);

  const handleFilesSave = () => {
    setPhotoQuery(({ range, version }) => ({ range, version: version + 1 }));
  };

  useEffect(() => {
    const controller = new AbortController();
    console.log(photoQuery);
    setIsLoading(true);
    setErr(undefined);

    async function getPhotos() {
      try {
        const url = new URL("photos", "http://localhost:8000");

        if (photoQuery?.range) {
          const { start, end } = photoQuery.range;

          const startStr = start.toISOString().split("T")[0];
          startStr && url.searchParams.set("start", startStr);

          const endStr = end.toISOString().split("T")[0];
          endStr && url.searchParams.set("end", endStr);
        }

        const response = await fetch(url);
        const rawBody: ApiResponse<PhotoResponse[]> = await response.json();
        const photos = rawBody.data.map(photoAdapter);
        const photoGroup = groupPhotosByDate(photos);

        setPhotoGroup(photoGroup);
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

    getPhotos();
    return () => controller.abort();
  }, [photoQuery]);

  const onSelectChip = (id: number) => {
    if (id === CUSTOM_RANGE) {
      // Open popup
      return;
    }

    setPhotoQuery(({ version }) => ({
      range: id === CURRENT_MONTH ? getCurrentMonthRange() : undefined,
      version: version + 1,
    }));
  };

  return (
    <div className="h-full w-full overflow-x-clip">
      <Navbar totalStorageGB={100} onFilesSave={handleFilesSave} />
      <UsageBar usedGB={17} totalGB={100} />
      <TimeFilter onSelectChip={onSelectChip} className="mt-1 mb-3"/>
      {photoGroup.length ? (
        <PhotoGrid photoGroup={photoGroup} isLoading={isLoading} />
      ) : (
        <Empty />
      )}
    </div>
  );
}

function Empty() {
  return (
    <div className="flex flex-col justify-center items-center text-center mx-4 mt-10">
      <div className="bg-primary-light p-4 rounded">
        <Images size={28} className="text-primary-dark" />
      </div>
      <h2 className="text-xl font-display font-semibold my-2">
        Aún no se han subido fotos
      </h2>
      <p className="text-secondary-foreground mx-auto max-w-[40ch] mb-6">
        Sube tus primeras fotos desde este dispositivo. Cada lote se guarda
        localmente y se agrupa por fecha de subida.
      </p>
      <button
        type="button"
        className="font-sans bg-primary-light text-[#174567] font-semibold py-4 px-10 rounded gap-4 flex justify-center items-center outline outline-primary-dark/70 | lg:cursor-pointer"
      >
        <Upload size={20} />
        <p className="hidden min-[400px]:inline">Subir</p>
      </button>
    </div>
  );
}
