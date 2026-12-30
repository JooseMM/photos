interface Props {
  usedGB: number;
  totalGB: number;
  className?: string;
}
export function UsageBar({ usedGB, totalGB, className }: Props) {
  return (
    <article
      className={`flex flex-col gap-y-2 w-full px-4 py-2 bg-primary-surface border-b border-secondary-outline ${className}`}
    >
      <div className="flex justify-between font-mono flex-wrap text-sm">
        <p className="text-primary-foreground/80 text-nowrap leading-4">
          {usedGB.toFixed(1)} / {totalGB.toFixed(1)} GB{" "}
          <span className="hidden min-[400px]:inline">usados</span>
        </p>
        <p className="text-primary-dark text-nowrap leading-4">
          {(totalGB - usedGB).toFixed(1)} GB <span>libres</span>
        </p>
      </div>
      <progress className="w-full" max={totalGB} value={usedGB}></progress>
    </article>
  );
}
