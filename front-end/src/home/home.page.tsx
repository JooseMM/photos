import { Navbar } from "./components/navbar/navbar.component";
import { TimeFilter } from "./components/time-filter.component";
import { UsageBar } from "./components/usage-bar.component";
import { PhotoGrid } from "./components/photo-grid.component";
import { Images, Upload } from "lucide-react";
import { UploadProgress } from "./components/upload-progress.component";
import { useHomePage } from "./home.hook";

export function HomePage() {
  const {
    isLoadingPhotos,
    uploadProgress,
    showProgress,
    photoGroup,

    handleChipSelection,
    updateUploadProgress,
    changeShowProgress,
    handleFilesSave,
  } = useHomePage();

  return (
    <div className="flex flex-col overflow-x-clip bg-primary-surface ">
      <Navbar
        totalStorageGB={100}
        onFilesSaved={handleFilesSave}
        updateUploadProgress={updateUploadProgress}
      />
      <UsageBar usedGB={17} totalGB={100} />
      <TimeFilter onSelectChip={handleChipSelection} className="mt-1" />
      {photoGroup.length ? (
        <PhotoGrid photoGroup={photoGroup} isLoadingPhotos={isLoadingPhotos} />
      ) : (
        <EmptyGrid />
      )}

      {showProgress && (
        <UploadProgress
          totalFiles={5}
          actualPercentage={uploadProgress}
          changeShowProgress={changeShowProgress}
          totalPercentage={100}
          totalSizeMb={200}
        />
      )}
    </div>
  );
}

function EmptyGrid() {
  return (
    <div className="flex relative flex-col justify-center items-center text-center mx-4 mt-10 overflow-clip">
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
