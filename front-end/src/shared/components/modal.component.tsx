import { useEffect } from "react";
import { createPortal } from "react-dom";

export function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  const target = document.getElementById("modal-root");
  if (!target) throw new Error("container 'modal-root' not found");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      onKeyUp={(e) => (e.key === "Escape" ? onClose : null)}
      onClick={(e) => {
        onClose();
        e.stopPropagation();
      }}
      className="fixed inset-0 z-50 grid place-items-center bg-primary-dark/40 backdrop-blur"
    >
      <div
        role="dialog"
        className="rounded bg-white p-8"
        onKeyUp={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    target,
  );
}
