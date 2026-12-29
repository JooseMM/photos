export const ALL_DATES = 0;
export const CURRENT_MONTH = 1;
export const CUSTOM_RANGE = 2;

export interface ChipItem {
  label: string;
  id: number;
}

export interface DateRange {
  start: Date;
  end: Date;
}

