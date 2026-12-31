const HEX6_OR_HASH = /^#?([0-9A-Fa-f]{6})$/;

const FALLBACK_GRAY = { r: 115, g: 115, b: 115 };

function rgbFromHex6(hex: string): { r: number; g: number; b: number } {
  const [, digits] = hex.trim().match(HEX6_OR_HASH) ?? [];
  if (!digits) return FALLBACK_GRAY;
  return {
    r: parseInt(digits.slice(0, 2), 16),
    g: parseInt(digits.slice(2, 4), 16),
    b: parseInt(digits.slice(4, 6), 16),
  };
}

export function rgbaFromHexColor(hex: string, alpha: number): string {
  const { r, g, b } = rgbFromHex6(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}
