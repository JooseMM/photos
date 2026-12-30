interface Props {
  src?: string;
  className?: string;
}
export function PhotoViewer({ src, className }: Props) {
  return (
    <article
      className={`rounded outline outline-secondary-outline bg-white ${className ?? ""}`}
    >
      {src ? (
        <img
          src={src}
          alt="selected collection"
          className="w-full h-full object-contain"
        />
      ) : (
        <p>Not Found</p>
      )}
    </article>
  );
}
