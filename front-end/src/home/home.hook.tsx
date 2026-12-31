import { groupPhotosByDate, photoAdapter } from "./adapters/photos.adapter";
import type { ApiResponse } from "./models/response.models";
import type { PhotoGroupItem, PhotoResponse } from "./models/photo.models";

import {
  CURRENT_MONTH,
  CUSTOM_RANGE,
  type DateRange,
} from "./models/chip.models";

import { useEffect, useState } from "react";

interface Return {
  isLoadingPhotos: boolean;
  uploadProgress: number | null;
  showProgress: boolean;
  photoGroup: PhotoGroupItem[];

  handleChipSelection: (id: number) => void;
  updateUploadProgress: (is: number | null) => void;
  changeShowProgress: (show: boolean) => void;
  handleFilesSave: () => void;
}
export function useHomePage(): Return {
  const [isLoadingPhotos, setIsLoadingPhotos] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [showProgress, setShowProgress] = useState(false);
  const [_err, setErr] = useState<string | undefined>(undefined);
  const [photoGroup, setPhotoGroup] = useState<PhotoGroupItem[]>([]);

  const [photoQuery, setPhotoQuery] = useState<{
    range?: DateRange;
    version: number;
  }>({ version: 1 });

  const handleFilesSave = () => {
    setPhotoQuery(({ range, version }) => ({ range, version: version + 1 }));
  };

  useEffect(() => {
    const controller = new AbortController();
    setIsLoadingPhotos(true);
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
          setIsLoadingPhotos(false);
        }
      }
    }

    getPhotos();
    return () => controller.abort();
  }, [photoQuery]);

  const handleChipSelection = (id: number) => {
    if (id === CUSTOM_RANGE) {
      // Open popup
      return;
    }

    setPhotoQuery(({ version }) => ({
      range: id === CURRENT_MONTH ? getCurrentMonthRange() : undefined,
      version: version + 1,
    }));
  };

  const updateUploadProgress = (progress: number | null) => {
    setUploadProgress(progress);
    setShowProgress(progress !== null);
  };

  const changeShowProgress = (show: boolean) => {
    setShowProgress(show);
  };

  return {
    isLoadingPhotos,
    uploadProgress,
    showProgress,
    photoGroup,

    handleFilesSave,
    changeShowProgress,
    updateUploadProgress,
    handleChipSelection,
  };
}

function getCurrentMonthRange(): DateRange {
  const now = new Date();

  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

  return {
    start,
    end,
  };
}
