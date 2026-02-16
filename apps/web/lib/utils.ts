import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizeGermanText(value: string) {
  return value
    .replace(/ue/g, "ü")
    .replace(/Ue/g, "Ü")
    .replace(/UE/g, "Ü")
    .replace(/oe/g, "ö")
    .replace(/Oe/g, "Ö")
    .replace(/OE/g, "Ö")
    .replace(/ae/g, "ä")
    .replace(/Ae/g, "Ä")
    .replace(/AE/g, "Ä");
}
