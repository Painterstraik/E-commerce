import type { CSSProperties } from "react";

export function toBackgroundImageStyle(imageUrl?: string | null): CSSProperties | undefined {
  if (!imageUrl) {
    return undefined;
  }
  const safeUrl = encodeURI(imageUrl).replace(/'/g, "%27");
  return { backgroundImage: `url('${safeUrl}')` };
}

