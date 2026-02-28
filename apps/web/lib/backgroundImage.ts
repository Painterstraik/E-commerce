import type { CSSProperties } from "react";

const DEFAULT_PRODUCT_PLACEHOLDER = "/products/placeholder.svg";

export function toBackgroundImageStyle(
  imageUrl?: string | null,
  fallbackUrl: string = DEFAULT_PRODUCT_PLACEHOLDER
): CSSProperties {
  const resolved = (imageUrl ?? "").trim() || fallbackUrl;
  const safeUrl = encodeURI(resolved).replace(/'/g, "%27");
  return { backgroundImage: `url('${safeUrl}')` };
}
