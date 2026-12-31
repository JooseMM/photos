import { Loader, Upload, X } from "lucide-react";
import { useEffect, useState } from "react";

interface Props {
  actualPercentage: number | null;
  totalPercentage: number;
  totalFiles: number;
  totalSizeMb: number;

  changeShowProgress: (show: boolean) => void;
}
export function UploadProgress({
  totalFiles,
  totalPercentage,
  actualPercentage,
  changeShowProgress,
}: Props) {
  const [forceHide, setForceHide] = useState(false);

  const estimatedFilesCompleted = actualPercentage
    ? Math.floor((actualPercentage / 100) * totalFiles)
    : 0;

  const handleForceHide = () => {
    setForceHide(true);
    setTimeout(() => changeShowProgress(false), 300);
  };

  return (
    <div
      className={`flex flex-col gap-4 sticky bottom-4 mx-4 z-50 bg-white rounded p-4 border border-secondary-outline ${actualPercentage !== null && !forceHide ? "animate-slide-in-bottom" : "animate-slide-out-bottom"}`}
    >
      <div className="flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <div className="bg-primary-light text-primary-dark p-2 rounded">
            {actualPercentage === 100 ? (
              <Upload />
            ) : (
              <Loader
                className="animate-spin mx-auto"
                style={{ animationDuration: "2s" }}
              />
            )}
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-sans font-semibold leading-4">
              Subiendo archivos...
            </p>
            <p className="font-mono text-sm text-secondary-foreground leading-4">
              {estimatedFilesCompleted} de {totalFiles} archivos
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <p className="font-mono text-primary-dark text-lg">
            {actualPercentage}%
          </p>
          <button
            type="button"
            className="p-2 rounded outline outline-secondary-outline"
            onClick={handleForceHide}
          >
            <X />
          </button>
        </div>
      </div>
      <progress
        className="w-full"
        max={totalPercentage}
        value={actualPercentage || 0}
      ></progress>
    </div>
  );
}
