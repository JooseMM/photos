export function filesAdapter(files: FileList): FormData {
  const formData = new FormData();

  for (const file of files) {
    formData.append("photo", file);
  }

  return formData;
}
