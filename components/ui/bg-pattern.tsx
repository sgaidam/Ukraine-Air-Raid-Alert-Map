import { CSSProperties } from "react";

type PatternType = "grid" | "dots" | "lines-h" | "lines-v";
type MaskType = "none" | "fade-edges" | "fade-y" | "fade-x" | "fade-top" | "fade-bottom";

interface BGPatternProps {
  pattern?: PatternType;
  mask?: MaskType;
  /** Fill color for the pattern lines/dots */
  fill?: string;
  /** Grid/dot cell size in px */
  size?: number;
  /** Dot radius (dots pattern only) */
  dotRadius?: number;
  className?: string;
  style?: CSSProperties;
}

const MASKS: Record<MaskType, string> = {
  none: "none",
  "fade-edges":
    "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
  "fade-y":
    "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
  "fade-x":
    "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)",
  "fade-top":
    "linear-gradient(to bottom, transparent 0%, black 30%)",
  "fade-bottom":
    "linear-gradient(to top, transparent 0%, black 30%)",
};

function buildGridSvg(fill: string, size: number): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><path d='M ${size} 0 L 0 0 0 ${size}' fill='none' stroke='${fill}' stroke-width='0.5'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function buildDotsSvg(fill: string, size: number, radius: number): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><circle cx='${size / 2}' cy='${size / 2}' r='${radius}' fill='${fill}'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function buildLinesHSvg(fill: string, size: number): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><line x1='0' y1='0' x2='${size}' y2='0' stroke='${fill}' stroke-width='0.5'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function buildLinesVSvg(fill: string, size: number): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><line x1='0' y1='0' x2='0' y2='${size}' stroke='${fill}' stroke-width='0.5'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export function BGPattern({
  pattern = "grid",
  mask = "none",
  fill = "rgba(255,255,255,0.08)",
  size = 32,
  dotRadius = 1,
  className,
  style,
}: BGPatternProps) {
  let bgImage: string;
  switch (pattern) {
    case "dots":
      bgImage = buildDotsSvg(fill, size, dotRadius);
      break;
    case "lines-h":
      bgImage = buildLinesHSvg(fill, size);
      break;
    case "lines-v":
      bgImage = buildLinesVSvg(fill, size);
      break;
    case "grid":
    default:
      bgImage = buildGridSvg(fill, size);
      break;
  }

  const maskImage = MASKS[mask];

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -10,
        pointerEvents: "none",
        backgroundImage: bgImage,
        backgroundRepeat: "repeat",
        backgroundSize: `${size}px ${size}px`,
        ...(maskImage !== "none"
          ? {
              WebkitMaskImage: maskImage,
              maskImage,
            }
          : {}),
        ...style,
      }}
    />
  );
}
