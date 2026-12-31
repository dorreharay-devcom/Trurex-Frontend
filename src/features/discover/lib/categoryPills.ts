const HSL_COLOR = /^hsl\(\s*(\d+)\s+([\d.]+)%\s+([\d.]+)%\s*\)$/i;

export function categoryPillColor(categoryCode: string): string {
  const hash = Array.from({ length: categoryCode.length }, (_, index) =>
    categoryCode.charCodeAt(index),
  ).reduce((n, codeUnit) => (n * 31 + codeUnit) >>> 0, 0);
  return `hsl(${hash % 360} 52% 42%)`;
}

export function categoryPillActiveSurface(baseColor: string): {
  backgroundColor: string;
  borderColor: string;
} {
  return {
    backgroundColor: withAlphaChannel(baseColor, 0.12),
    borderColor: withAlphaChannel(baseColor, 0.42),
  };
}

function withAlphaChannel(color: string, alpha: number): string {
  const t = color.trim();
  if (t.startsWith('#') && (t.length === 7 || t.length === 9)) {
    const a = Math.round(alpha * 255)
      .toString(16)
      .padStart(2, '0');
    return t.length === 7 ? `${t}${a}` : `${t.slice(0, 7)}${a}`;
  }
  const hsl = t.match(HSL_COLOR);
  if (hsl) {
    const [, hue, saturation, lightness] = hsl;
    return `hsla(${hue}, ${saturation}%, ${lightness}%, ${alpha})`;
  }
  return t;
}
