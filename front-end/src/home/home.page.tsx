import { useEffect, useState } from "react";
import { Navbar } from "./components/navbar.component";
import { TimeFilter } from "./components/time-filter.component";
import { UsageBar } from "./components/usage-bar.component";
import {
  CURRENT_MONTH,
  CUSTOM_RANGE,
  type DateRange,
} from "./models/chip.models";
import type { ApiResponse, PhotoResponse } from "./models/response.models";
import { groupPhotosByDate, photoAdapter } from "./adapters/photos.adapter";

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
  const [range, setRange] = useState<DateRange | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState<string | undefined>(undefined);

  useEffect(() => {
    const controller = new AbortController();

    setIsLoading(true);
    setErr(undefined);

    async function loadPhotos() {
      try {
        const url = new URL("photos", "http://localhost:8000");

        if (range) {
          const { start, end } = range;

          const startStr = start.toISOString().split("T")[0];
          startStr && url.searchParams.set("start", startStr);

          const endStr = end.toISOString().split("T")[0];
          endStr && url.searchParams.set("end", endStr);
        }

        const response = await fetch(url);
        const rawBody: ApiResponse<PhotoResponse[]> = await response.json();
        const photos = rawBody.data.map(photoAdapter);
        const photoGroup = groupPhotosByDate(photos);
        console.log(photoGroup);
      } catch (e: unknown) {
        if (e instanceof Error) {
          if (e.name === "AbortError") return;
          setErr(e instanceof Error ? e.message : "Failed to load photos");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadPhotos();
    return () => controller.abort();
  }, [range]);

  const onSelectChip = (id: number) => {
    if (id === CUSTOM_RANGE) {
      // Open popup
      return;
    }
    setRange(id === CURRENT_MONTH ? getCurrentMonthRange() : undefined);
  };

  return (
    <div>
      <Navbar
        onTogglePopup={() => console.log("clicked!")}
        totalStorageGB={100}
      />
      <UsageBar usedGB={17} totalGB={100} />
      <TimeFilter onSelectChip={onSelectChip} />
    </div>
  );
}
