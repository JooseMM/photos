import { filesAdapter } from "@/details/adapters/upload.adapter";
import type { UploadResponse } from "@/details/models/upload-response.models";
import type { ApiResponse } from "@/home/models/response.models";
import { useRef, useState } from "react";

interface Return {
  isUploadInProgress: boolean;
  uploadProgress: number | null;
  fileInputRef: React.Ref<HTMLInputElement>;
  error: string | null;

  handleClick: () => void;
  handleUploadFiles: (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => Promise<void>;
}
export function useNavbar({
  onFilesSaved,
  updateUploadProgress,
}: {
  onFilesSaved: () => void;
  updateUploadProgress: (progress: number | null) => void;
}): Return {
  const fileInputRef: React.Ref<HTMLInputElement> | undefined = useRef(null);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const handleClick = () => {
     updateUploadProgress(0);
    // fileInputRef.current?.click();
  };

  const handleUploadFiles = async (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    try {
      const files = e.target.files;
      if (!files || files.length === 0) {
        return;
      }

      updateUploadProgress(0);
      const { data, status } = await uploadPhotosWithProgress(
        files,
        (percentage) => {
          if (percentage !== null) {
            setUploadProgress(Math.round(percentage));
          }
          console.log(percentage);
        },
      );

      if (status >= 400) {
        setError(
          "No se pudo guardar archivos, por favor intentalo nuevamente.",
        );
      } else if (data.failed.length > data.uploaded) {
        setError(data.failed.join(""));
      } else {
        onFilesSaved();
      }
    } catch {
      setError("No se pudo guardar archivos, por favor intentalo nuevamente.");
    } finally {
      updateUploadProgress(100);
      e.target.value = "";
    }
  };

  const isUploadInProgress = uploadProgress !== null && uploadProgress < 100;

  return {
    isUploadInProgress,
    uploadProgress,
    fileInputRef,
    error,

    handleClick,
    handleUploadFiles,
  };
}

function uploadPhotosWithProgress(
  files: FileList,
  onProgress: (percent: number | null) => void,
  onAbortRef?: (abort: () => void) => void,
): Promise<{ status: number; data: UploadResponse }> {
  const url = new URL("photos", "http://localhost:8000");
  const body = filesAdapter(files);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    onAbortRef?.(() => xhr.abort());

    xhr.open("POST", url.toString(), true);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) {
        onProgress((event.loaded / event.total) * 100);
      } else {
        onProgress(null);
      }
    };

    xhr.onload = () => {
      let parsed: ApiResponse<UploadResponse> | null = null;
      try {
        parsed = JSON.parse(xhr.responseText);
      } catch {
        reject(new Error("Invalid JSON response from server"));
        return;
      }

      const status = parsed?.status ?? xhr.status;
      if (!parsed?.data && status < 400) {
        reject(new Error("Missing response data"));
        return;
      } else if (!parsed) {
        reject(new Error("Missing response body"));
        return;
      }

      resolve({ status, data: parsed.data });
    };

    xhr.onerror = () => reject(new Error("Network error during upload"));
    xhr.onabort = () => reject(new Error("Upload aborted"));
    xhr.ontimeout = () => reject(new Error("Upload timed out"));

    xhr.send(body as Document | XMLHttpRequestBodyInit | null);
  });
}
