import { useState } from "react";
import {
  ALL_DATES,
  CURRENT_MONTH,
  CUSTOM_RANGE,
  type ChipItem,
} from "../models/chip.models";

interface Props {
  onSelectChip: (id: number) => void;
  className?: string;
}
export function TimeFilter({ onSelectChip, className }: Props) {
  const [chipId, setChipId] = useState(ALL_DATES);

  const chipList: ChipItem[] = [
    { label: "All dates", id: ALL_DATES },
    { label: "This month", id: CURRENT_MONTH },
    { label: "Custom range", id: CUSTOM_RANGE },
  ];

  const onSelect = (id: number) => {
    setChipId(id);
    onSelectChip(id);
  };

  return (
    <ul
      className={`flex gap-x-2 px-4 py-3 font-sans font-medium ${className ?? ""}`}
    >
      {chipList.map(({ label, id }) => (
        <li
          key={id}
          onKeyUp={(e) =>
            e.key.toLowerCase() === "space" ? onSelectChip(id) : null
          }
          onClick={() => onSelect(id)}
          className={`transition duration-300 ease-in-out rounded-full px-4 outline text-sm text-primary-foreground p-1 ${id === chipId ? "bg-primary-light outline-primary-dark/80 text-primary-dark" : "outline-primary-outline/50"} | lg:hover:cursor-pointer lg:hover:opacity-80`}
        >
          {label}
        </li>
      ))}
    </ul>
  );
}
