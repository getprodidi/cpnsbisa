"use client";

import React from "react";
import {
  CellSpec,
  DiagramSpec,
  QuadrantPos,
  ShapeFill,
  ShapeKind,
  ShapeSize,
  ShapeSpec,
} from "@/lib/figural/types";

const INK = "#101b18";
const MUTED = "#536B64";
const ACCENT = "#117560";
const RED = "#DC2626";

function resolveFill(fill?: ShapeFill): string {
  switch (fill) {
    case "white":
      return "#FFFFFF";
    case "gray":
      return "#95ADA5";
    case "blue":
      return "#117560";
    case "red":
      return "#DC2626";
    case "black":
    default:
      return INK;
  }
}

function resolveRadius(size?: ShapeSize, base = 18): number {
  switch (size) {
    case "xs":
      return base * 0.56;
    case "sm":
      return base * 0.72;
    case "lg":
      return base * 1.18;
    case "md":
    default:
      return base;
  }
}

function regularPolygonPoints(cx: number, cy: number, r: number, sides: number, startDeg = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const a = ((startDeg + (i * 360) / sides) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function starPoints(cx: number, cy: number, rOuter: number, rInner: number, ptsCount = 5): string {
  const pts: string[] = [];
  for (let i = 0; i < ptsCount * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = ((-90 + (i * 180) / ptsCount) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}

export function renderShape(shape: ShapeSpec, cx: number, cy: number, baseR = 18, key?: React.Key): React.ReactNode {
  const fill = resolveFill(shape.fill);
  const r = resolveRadius(shape.size, baseR);
  const rot = shape.rot ?? 0;
  const sw = Math.max(1.8, Math.min(2.6, baseR * 0.13));
  const transform = rot ? `rotate(${rot} ${cx} ${cy})` : undefined;

  const drawKind = (kind: ShapeKind): React.ReactNode => {
    switch (kind) {
      case "circle":
        return <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth={sw} />;
      case "square":
        return (
          <rect
            x={cx - r * 0.92}
            y={cy - r * 0.92}
            width={r * 1.84}
            height={r * 1.84}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
          />
        );
      case "rect":
        return (
          <rect
            x={cx - r * 1.18}
            y={cy - r * 0.72}
            width={r * 2.36}
            height={r * 1.44}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
          />
        );
      case "tri":
        return (
          <polygon
            points={`${cx},${cy - r * 1.05} ${cx - r * 1.04},${cy + r * 0.88} ${cx + r * 1.04},${cy + r * 0.88}`}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        );
      case "diamond":
      case "rhombus":
        return (
          <polygon
            points={`${cx},${cy - r * 1.1} ${cx + r * 0.85},${cy} ${cx},${cy + r * 1.1} ${cx - r * 0.85},${cy}`}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        );
      case "kite":
        return (
          <polygon
            points={`${cx},${cy - r * 1.1} ${cx + r * 0.82},${cy - r * 0.22} ${cx},${cy + r * 1.12} ${cx - r * 0.82},${cy - r * 0.22}`}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        );
      case "trapezoid":
        return (
          <polygon
            points={`${cx - r * 0.65},${cy - r * 0.75} ${cx + r * 0.65},${cy - r * 0.75} ${cx + r * 1.12},${cy + r * 0.75} ${cx - r * 1.12},${cy + r * 0.75}`}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        );
      case "parallelogram":
        return (
          <polygon
            points={`${cx - r * 0.72},${cy - r * 0.72} ${cx + r * 1.18},${cy - r * 0.72} ${cx + r * 0.72},${cy + r * 0.72} ${cx - r * 1.18},${cy + r * 0.72}`}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        );
      case "pent":
        return (
          <polygon
            points={regularPolygonPoints(cx, cy, r * 1.05, 5)}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        );
      case "hex":
        return (
          <polygon
            points={regularPolygonPoints(cx, cy, r * 1.05, 6)}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        );
      case "hept":
        return (
          <polygon
            points={regularPolygonPoints(cx, cy, r * 1.06, 7)}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        );
      case "oct":
        return (
          <polygon
            points={regularPolygonPoints(cx, cy, r * 1.06, 8, -67.5)}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        );
      case "dec":
        return (
          <polygon
            points={regularPolygonPoints(cx, cy, r * 1.06, 10)}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        );
      case "star":
        return (
          <polygon
            points={starPoints(cx, cy, r * 1.1, r * 0.48, 5)}
            fill={fill}
            stroke={INK}
            strokeWidth={sw * 0.85}
            strokeLinejoin="round"
          />
        );
      case "arrow": {
        // Default rot=0 points UP
        const len = r * 1.08;
        const shaft = r * 0.3;
        const headW = r * 0.72;
        const headY = cy - len + r * 0.85;
        return (
          <polygon
            points={`${cx},${cy - len} ${cx + headW},${headY} ${cx + shaft},${headY} ${cx + shaft},${cy + len} ${cx - shaft},${cy + len} ${cx - shaft},${headY} ${cx - headW},${headY}`}
            fill={fill}
            stroke={INK}
            strokeWidth={sw * 0.75}
            strokeLinejoin="round"
          />
        );
      }
      case "dblArrow": {
        const len = r * 1.12;
        const hw = r * 0.56;
        const sh = r * 0.24;
        const neck = len - r * 0.55;
        return (
          <polygon
            points={`${cx - len},${cy} ${cx - neck},${cy - hw} ${cx - neck},${cy - sh} ${cx + neck},${cy - sh} ${cx + neck},${cy - hw} ${cx + len},${cy} ${cx + neck},${cy + hw} ${cx + neck},${cy + sh} ${cx - neck},${cy + sh} ${cx - neck},${cy + hw}`}
            fill={fill}
            stroke={INK}
            strokeWidth={sw * 0.7}
            strokeLinejoin="round"
          />
        );
      }
      case "semiCircle":
        return (
          <path
            d={`M ${cx - r},${cy + r * 0.4} A ${r},${r} 0 0 1 ${cx + r},${cy + r * 0.4} Z`}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
          />
        );
      case "quarterCircle":
        return (
          <path
            d={`M ${cx - r * 0.7},${cy + r * 0.7} L ${cx - r * 0.7},${cy - r * 0.7} A ${r * 1.4},${r * 1.4} 0 0 1 ${cx + r * 0.7},${cy + r * 0.7} Z`}
            fill={fill}
            stroke={INK}
            strokeWidth={sw}
          />
        );
      case "squareDiag":
        return (
          <g>
            <rect
              x={cx - r}
              y={cy - r}
              width={r * 2}
              height={r * 2}
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth={sw}
            />
            <line x1={cx - r} y1={cy - r} x2={cx + r} y2={cy + r} stroke={INK} strokeWidth={sw * 0.85} />
            <line x1={cx + r} y1={cy - r} x2={cx - r} y2={cy + r} stroke={INK} strokeWidth={sw * 0.85} />
          </g>
        );
      case "circleCross":
        return (
          <g>
            <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={sw} />
            <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={INK} strokeWidth={sw * 0.8} />
            <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke={INK} strokeWidth={sw * 0.8} />
          </g>
        );
      case "cube3d": {
        const s = r * 0.86;
        const dx = s * 0.55;
        const dy = s * 0.42;
        return (
          <g stroke={INK} strokeWidth={sw * 0.85} strokeLinejoin="round">
            {/* top */}
            <polygon
              points={`${cx - s + dx},${cy - s - dy} ${cx + s + dx},${cy - s - dy} ${cx + s},${cy - s} ${cx - s},${cy - s}`}
              fill="#EDF2EF"
            />
            {/* right */}
            <polygon
              points={`${cx + s},${cy - s} ${cx + s + dx},${cy - s - dy} ${cx + s + dx},${cy + s - dy} ${cx + s},${cy + s}`}
              fill="#C3D2C8"
            />
            {/* front */}
            <rect x={cx - s} y={cy - s} width={s * 2} height={s * 2} fill="#FFFFFF" />
          </g>
        );
      }
      case "cuboid3d": {
        const w = r * 1.05;
        const h = r * 0.65;
        const dx = r * 0.45;
        const dy = r * 0.36;
        return (
          <g stroke={INK} strokeWidth={sw * 0.85} strokeLinejoin="round">
            <polygon
              points={`${cx - w + dx},${cy - h - dy} ${cx + w + dx},${cy - h - dy} ${cx + w},${cy - h} ${cx - w},${cy - h}`}
              fill="#EDF2EF"
            />
            <polygon
              points={`${cx + w},${cy - h} ${cx + w + dx},${cy - h - dy} ${cx + w + dx},${cy + h - dy} ${cx + w},${cy + h}`}
              fill="#C3D2C8"
            />
            <rect x={cx - w} y={cy - h} width={w * 2} height={h * 2} fill="#FFFFFF" />
          </g>
        );
      }
      case "cylinder": {
        const rx = r * 0.88;
        const ry = r * 0.34;
        const h = r * 1.4;
        return (
          <g stroke={INK} strokeWidth={sw * 0.85}>
            <path
              d={`M ${cx - rx},${cy - h / 2} L ${cx - rx},${cy + h / 2} A ${rx},${ry} 0 0 0 ${cx + rx},${cy + h / 2} L ${cx + rx},${cy - h / 2} Z`}
              fill="#FFFFFF"
            />
            <ellipse cx={cx} cy={cy - h / 2} rx={rx} ry={ry} fill="#DDE6E0" />
            <path
              d={`M ${cx - rx},${cy + h / 2} A ${rx},${ry} 0 0 1 ${cx + rx},${cy + h / 2}`}
              fill="none"
              strokeDasharray="3 3"
              stroke={MUTED}
            />
          </g>
        );
      }
      case "cone": {
        const rx = r * 0.92;
        const ry = r * 0.32;
        return (
          <g stroke={INK} strokeWidth={sw * 0.85} strokeLinejoin="round">
            <path
              d={`M ${cx},${cy - r * 1.05} L ${cx - rx},${cy + r * 0.72} A ${rx},${ry} 0 0 0 ${cx + rx},${cy + r * 0.72} Z`}
              fill="#FFFFFF"
            />
            <path
              d={`M ${cx - rx},${cy + r * 0.72} A ${rx},${ry} 0 0 1 ${cx + rx},${cy + r * 0.72}`}
              fill="none"
              strokeDasharray="3 3"
              stroke={MUTED}
            />
          </g>
        );
      }
      case "sphere":
        return (
          <g stroke={INK} strokeWidth={sw * 0.85}>
            <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" />
            <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.35} fill="none" stroke={MUTED} strokeDasharray="3 3" />
            <path d={`M ${cx - r},${cy} A ${r},${r * 0.35} 0 0 0 ${cx + r},${cy}`} fill="none" />
          </g>
        );
      case "prism3":
        return (
          <g stroke={INK} strokeWidth={sw * 0.85} strokeLinejoin="round">
            <polygon
              points={`${cx - r * 0.85},${cy + r * 0.82} ${cx - r * 0.15},${cy - r * 0.78} ${cx + r * 0.52},${cy + r * 0.82}`}
              fill="#FFFFFF"
            />
            <polygon
              points={`${cx - r * 0.15},${cy - r * 0.78} ${cx + r * 0.42},${cy - r * 1.02} ${cx + r * 1.04},${cy + r * 0.55} ${cx + r * 0.52},${cy + r * 0.82}`}
              fill="#C3D2C8"
            />
          </g>
        );
      case "prism5":
        return (
          <g stroke={INK} strokeWidth={sw * 0.85} strokeLinejoin="round">
            <polygon
              points={`${cx - r * 0.9},${cy - r * 0.55} ${cx - r * 0.9},${cy + r * 0.65} ${cx},${cy + r * 0.95} ${cx + r * 0.9},${cy + r * 0.65} ${cx + r * 0.9},${cy - r * 0.55}`}
              fill="#FFFFFF"
            />
            <polygon
              points={`${cx},${cy - r * 1.05} ${cx + r * 0.9},${cy - r * 0.6} ${cx + r * 0.55},${cy - r * 0.2} ${cx - r * 0.55},${cy - r * 0.2} ${cx - r * 0.9},${cy - r * 0.6}`}
              fill="#DDE6E0"
            />
            <line x1={cx - r * 0.55} y1={cy - r * 0.2} x2={cx - r * 0.55} y2={cy + r * 0.82} />
            <line x1={cx + r * 0.55} y1={cy - r * 0.2} x2={cx + r * 0.55} y2={cy + r * 0.82} />
          </g>
        );
      case "pyramid3":
        return (
          <g stroke={INK} strokeWidth={sw * 0.85} strokeLinejoin="round">
            <polygon
              points={`${cx},${cy - r * 1.05} ${cx - r * 0.95},${cy + r * 0.72} ${cx + r * 0.12},${cy + r * 0.95}`}
              fill="#FFFFFF"
            />
            <polygon
              points={`${cx},${cy - r * 1.05} ${cx + r * 0.12},${cy + r * 0.95} ${cx + r * 0.98},${cy + r * 0.55}`}
              fill="#C3D2C8"
            />
            <line x1={cx - r * 0.95} y1={cy + r * 0.72} x2={cx + r * 0.98} y2={cy + r * 0.55} strokeDasharray="3 3" stroke={MUTED} />
          </g>
        );
      case "pyramid4":
        return (
          <g stroke={INK} strokeWidth={sw * 0.85} strokeLinejoin="round">
            <polygon
              points={`${cx},${cy - r * 1.05} ${cx - r * 0.98},${cy + r * 0.65} ${cx + r * 0.18},${cy + r * 0.95}`}
              fill="#FFFFFF"
            />
            <polygon
              points={`${cx},${cy - r * 1.05} ${cx + r * 0.18},${cy + r * 0.95} ${cx + r * 1.02},${cy + r * 0.45}`}
              fill="#C3D2C8"
            />
            <line x1={cx - r * 0.98} y1={cy + r * 0.65} x2={cx - r * 0.12} y2={cy + r * 0.25} strokeDasharray="3 3" stroke={MUTED} />
            <line x1={cx - r * 0.12} y1={cy + r * 0.25} x2={cx + r * 1.02} y2={cy + r * 0.45} strokeDasharray="3 3" stroke={MUTED} />
            <line x1={cx} y1={cy - r * 1.05} x2={cx - r * 0.12} y2={cy + r * 0.25} strokeDasharray="3 3" stroke={MUTED} />
          </g>
        );
      case "pyramid6":
        return (
          <g stroke={INK} strokeWidth={sw * 0.8} strokeLinejoin="round">
            <polygon
              points={`${cx},${cy - r * 1.08} ${cx - r * 1.0},${cy + r * 0.55} ${cx - r * 0.4},${cy + r * 0.92}`}
              fill="#FFFFFF"
            />
            <polygon
              points={`${cx},${cy - r * 1.08} ${cx - r * 0.4},${cy + r * 0.92} ${cx + r * 0.45},${cy + r * 0.92}`}
              fill="#EDF2EF"
            />
            <polygon
              points={`${cx},${cy - r * 1.08} ${cx + r * 0.45},${cy + r * 0.92} ${cx + r * 1.02},${cy + r * 0.55}`}
              fill="#C3D2C8"
            />
          </g>
        );
      case "octahedron":
        return (
          <g stroke={INK} strokeWidth={sw * 0.85} strokeLinejoin="round">
            <polygon points={`${cx},${cy - r * 1.08} ${cx - r * 0.95},${cy} ${cx + r * 0.1},${cy + r * 0.25}`} fill="#FFFFFF" />
            <polygon points={`${cx},${cy - r * 1.08} ${cx + r * 0.1},${cy + r * 0.25} ${cx + r * 0.95},${cy}`} fill="#C3D2C8" />
            <polygon points={`${cx},${cy + r * 1.08} ${cx - r * 0.95},${cy} ${cx + r * 0.1},${cy + r * 0.25}`} fill="#EDF2EF" />
            <polygon points={`${cx},${cy + r * 1.08} ${cx + r * 0.1},${cy + r * 0.25} ${cx + r * 0.95},${cy}`} fill="#95ADA5" />
          </g>
        );
      case "letter":
      case "text":
        return (
          <text
            x={cx}
            y={cy + r * 0.42}
            textAnchor="middle"
            fontSize={r * (shape.text && shape.text.length > 2 ? 0.92 : 1.5)}
            fontWeight={800}
            fontFamily="system-ui, -apple-system, sans-serif"
            fill={fill}
          >
            {shape.text ?? ""}
          </text>
        );
      default:
        return null;
    }
  };

  return (
    <g key={key} transform={transform}>
      {drawKind(shape.kind)}
    </g>
  );
}

function quadXY(pos: QuadrantPos, box = 64): [number, number] {
  const pad = box * 0.24;
  const mid = box / 2;
  const far = box - pad;
  switch (pos) {
    case "TL":
      return [pad, pad];
    case "TR":
      return [far, pad];
    case "BR":
      return [far, far];
    case "BL":
      return [pad, far];
    case "TC":
      return [mid, pad];
    case "BC":
      return [mid, far];
    case "LC":
      return [pad, mid];
    case "RC":
      return [far, mid];
    case "C":
    default:
      return [mid, mid];
  }
}

export function renderCellInner(cell: CellSpec, size = 64): React.ReactNode {
  const mid = size / 2;
  switch (cell.type) {
    case "qmark":
      return (
        <text
          x={mid}
          y={mid + size * 0.18}
          textAnchor="middle"
          fontSize={size * 0.54}
          fontWeight={900}
          fontFamily="system-ui, sans-serif"
          fill={INK}
        >
          ?
        </text>
      );
    case "shape":
      return renderShape(cell.shape, mid, mid, size * 0.3);
    case "nested":
      return (
        <g>
          {renderShape({ ...cell.outer, size: "lg" }, mid, mid, size * 0.35)}
          {renderShape({ ...cell.inner, size: "sm" }, mid, mid, size * 0.21)}
        </g>
      );
    case "row": {
      const n = cell.items.length;
      const step = size / (n + 0.5);
      const startX = mid - ((n - 1) * step) / 2;
      const r = Math.min(size * 0.22, step * 0.36);
      return (
        <g>
          {cell.items.map((sh, i) => renderShape(sh, startX + i * step, mid, r, i))}
        </g>
      );
    }
    case "set": {
      const n = cell.items.length;
      if (n <= 2) {
        const xs = n === 1 ? [mid] : [size * 0.3, size * 0.7];
        return <g>{cell.items.map((sh, i) => renderShape(sh, xs[i], mid, size * 0.2, i))}</g>;
      }
      const coords: [number, number][] =
        n === 3
          ? [
              [size * 0.3, size * 0.32],
              [size * 0.7, size * 0.32],
              [mid, size * 0.7],
            ]
          : [
              [size * 0.3, size * 0.3],
              [size * 0.7, size * 0.3],
              [size * 0.3, size * 0.7],
              [size * 0.7, size * 0.7],
            ];
      return (
        <g>
          {cell.items.slice(0, 4).map((sh, i) => renderShape(sh, coords[i][0], coords[i][1], size * 0.16, i))}
        </g>
      );
    }
    case "dots": {
      const n = cell.count;
      if (cell.layout === "tri") {
        // Triangular dot arrangement: 1, 3, 6, 10, 15, 21
        const rowsCount = Math.round((Math.sqrt(1 + 8 * n) - 1) / 2);
        const spacing = Math.min(size * 0.17, (size - 14) / Math.max(1, rowsCount));
        const dotR = Math.max(2.2, spacing * 0.3);
        const totalH = (rowsCount - 1) * spacing;
        const startY = mid - totalH / 2;
        const pts: [number, number][] = [];
        for (let r = 0; r < rowsCount; r++) {
          const cols = r + 1;
          const rowW = (cols - 1) * spacing;
          for (let c = 0; c < cols; c++) {
            pts.push([mid - rowW / 2 + c * spacing, startY + r * spacing]);
          }
        }
        return (
          <g>
            {pts.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={dotR} fill={INK} />
            ))}
          </g>
        );
      }
      const cols = n <= 3 ? n : n <= 6 ? 3 : 4;
      const rows = Math.ceil(n / cols);
      const sx = Math.min(size * 0.24, (size - 16) / Math.max(1, cols));
      const sy = Math.min(size * 0.26, (size - 16) / Math.max(1, rows));
      const r = n <= 4 ? size * 0.08 : size * 0.068;
      const pts: [number, number][] = [];
      for (let i = 0; i < n; i++) {
        const rr = Math.floor(i / cols);
        const cc = i % cols;
        const rowLen = rr === rows - 1 ? n - rr * cols : cols;
        const x = mid - ((rowLen - 1) * sx) / 2 + cc * sx;
        const y = mid - ((rows - 1) * sy) / 2 + rr * sy;
        pts.push([x, y]);
      }
      return (
        <g>
          {pts.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={INK} />
          ))}
        </g>
      );
    }
    case "stars": {
      const n = cell.count;
      const cols = n <= 3 ? n : n <= 6 ? 3 : 4;
      const rows = Math.ceil(n / cols);
      const sx = Math.min(size * 0.26, (size - 12) / Math.max(1, cols));
      const sy = Math.min(size * 0.28, (size - 14) / Math.max(1, rows));
      const r = n <= 4 ? size * 0.11 : size * 0.085;
      const items: React.ReactNode[] = [];
      for (let i = 0; i < n; i++) {
        const rr = Math.floor(i / cols);
        const cc = i % cols;
        const rowLen = rr === rows - 1 ? n - rr * cols : cols;
        const x = mid - ((rowLen - 1) * sx) / 2 + cc * sx;
        const y = mid - ((rows - 1) * sy) / 2 + rr * sy;
        items.push(renderShape({ kind: "star", fill: "black" }, x, y, r, i));
      }
      return <g>{items}</g>;
    }
    case "lines": {
      const n = cell.count;
      const pad = size * 0.16;
      const step = n === 1 ? 0 : (size - pad * 2) / (n - 1);
      return (
        <g stroke={INK} strokeWidth={2.3} strokeLinecap="round">
          {Array.from({ length: n }).map((_, i) => {
            const x = n === 1 ? mid : pad + i * step;
            return <line key={i} x1={x} y1={size * 0.2} x2={x} y2={size * 0.8} />;
          })}
        </g>
      );
    }
    case "edges": {
      const p = size * 0.2;
      const f = size - p;
      const has = (s: "T" | "B" | "L" | "R") => cell.sides.includes(s);
      return (
        <g>
          <rect x={p} y={p} width={f - p} height={f - p} fill="none" stroke="#DDE6E0" strokeWidth={1.4} strokeDasharray="3 3" />
          <g stroke={INK} strokeWidth={4} strokeLinecap="round">
            {has("T") && <line x1={p} y1={p} x2={f} y2={p} />}
            {has("B") && <line x1={p} y1={f} x2={f} y2={f} />}
            {has("L") && <line x1={p} y1={p} x2={p} y2={f} />}
            {has("R") && <line x1={f} y1={p} x2={f} y2={f} />}
          </g>
        </g>
      );
    }
    case "diags": {
      const p = size * 0.18;
      const f = size - p;
      return (
        <g stroke={INK} strokeWidth={2.8} strokeLinecap="round">
          {cell.segs.includes("\\") && <line x1={p} y1={p} x2={f} y2={f} />}
          {cell.segs.includes("/") && <line x1={f} y1={p} x2={p} y2={f} />}
          {cell.segs.includes("-") && <line x1={p} y1={mid} x2={f} y2={mid} />}
          {cell.segs.includes("|") && <line x1={mid} y1={p} x2={mid} y2={f} />}
        </g>
      );
    }
    case "strip": {
      const n = cell.cells.length;
      const cw = (size - 10) / n;
      const ch = Math.min(size * 0.34, cw * 1.05);
      const y = mid - ch / 2;
      return (
        <g>
          {cell.cells.map((v, i) => {
            const x = 5 + i * cw;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={cw}
                  height={ch}
                  fill={v === "B" ? INK : "#FFFFFF"}
                  stroke={INK}
                  strokeWidth={1.6}
                />
                {v === "dot" && <circle cx={x + cw / 2} cy={mid} r={ch * 0.28} fill={INK} />}
                {v === "tri" && renderShape({ kind: "tri", fill: "black" }, x + cw / 2, mid, ch * 0.3)}
              </g>
            );
          })}
        </g>
      );
    }
    case "binCircles": {
      const n = cell.cells.length;
      const step = (size - 10) / n;
      const r = Math.min(size * 0.12, step * 0.36);
      return (
        <g>
          {cell.cells.map((v, i) => (
            <circle
              key={i}
              cx={5 + step * (i + 0.5)}
              cy={mid}
              r={r}
              fill={v === "B" ? INK : "#FFFFFF"}
              stroke={INK}
              strokeWidth={1.8}
            />
          ))}
        </g>
      );
    }
    case "quadrant": {
      return (
        <g>
          {cell.gridLines && (
            <g stroke="#C3D2C8" strokeWidth={1.2} strokeDasharray="3 2">
              <line x1={mid} y1={4} x2={mid} y2={size - 4} />
              <line x1={4} y1={mid} x2={size - 4} y2={mid} />
            </g>
          )}
          {cell.tokens.map((t, i) => {
            const [x, y] = quadXY(t.pos, size);
            return renderShape(t.shape, x, y, size * 0.145, i);
          })}
        </g>
      );
    }
    case "counts": {
      const rows = cell.items.length;
      const rowH = size / (rows + 0.3);
      return (
        <g>
          {cell.items.map((it, idx) => {
            const y = (idx + 0.65) * rowH;
            if (it.count <= 5) {
              const step = Math.min(12, (size - 12) / Math.max(1, it.count));
              const startX = mid - ((it.count - 1) * step) / 2;
              return (
                <g key={idx}>
                  {Array.from({ length: it.count }).map((_, k) =>
                    renderShape(it.shape, startX + k * step, y, 4.8, k)
                  )}
                </g>
              );
            }
            return (
              <g key={idx}>
                {renderShape(it.shape, size * 0.32, y, 7)}
                <text
                  x={size * 0.62}
                  y={y + 5}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={800}
                  fill={INK}
                >
                  ×{it.count}
                </text>
              </g>
            );
          })}
        </g>
      );
    }
    case "cubeFaces": {
      const s = size * 0.28;
      const cx = mid - 4;
      const cy = mid + 6;
      const dx = s * 0.72;
      const dy = s * 0.56;
      return (
        <g>
          <g stroke={INK} strokeWidth={1.8} strokeLinejoin="round">
            <polygon
              points={`${cx - s},${cy - s} ${cx - s + dx},${cy - s - dy} ${cx + s + dx},${cy - s - dy} ${cx + s},${cy - s}`}
              fill="#F8FAF9"
            />
            <polygon
              points={`${cx + s},${cy - s} ${cx + s + dx},${cy - s - dy} ${cx + s + dx},${cy + s - dy} ${cx + s},${cy + s}`}
              fill="#DDE6E0"
            />
            <rect x={cx - s} y={cy - s} width={s * 2} height={s * 2} fill="#FFFFFF" />
          </g>
          {renderShape(cell.faces[0], cx + dx * 0.5, cy - s - dy * 0.5, 5.8)}
          {renderShape(cell.faces[1], cx, cy, 8)}
          {renderShape(cell.faces[2], cx + s + dx * 0.5, cy - dy * 0.5, 5.8)}
        </g>
      );
    }
    case "diceFace": {
      const pipMap: Record<number, [number, number][]> = {
        1: [[0.5, 0.5]],
        2: [[0.28, 0.28], [0.72, 0.72]],
        3: [[0.26, 0.26], [0.5, 0.5], [0.74, 0.74]],
        4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
        5: [[0.26, 0.26], [0.74, 0.26], [0.5, 0.5], [0.26, 0.74], [0.74, 0.74]],
        6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]],
      };
      const pips = pipMap[cell.value] ?? [];
      return (
        <g>
          <rect x={8} y={8} width={size - 16} height={size - 16} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
          {pips.map(([px, py], i) => (
            <circle key={i} cx={8 + px * (size - 16)} cy={8 + py * (size - 16)} r={size * 0.068} fill={INK} />
          ))}
        </g>
      );
    }
    case "miniNet": {
      const maxC = Math.max(...cell.cells.map((x) => x.c));
      const maxR = Math.max(...cell.cells.map((x) => x.r));
      const s = Math.min((size - 12) / (maxC + 1), (size - 12) / (maxR + 1));
      const ox = (size - (maxC + 1) * s) / 2;
      const oy = (size - (maxR + 1) * s) / 2;
      return (
        <g>
          {cell.cells.map((pt, i) => (
            <rect
              key={i}
              x={ox + pt.c * s}
              y={oy + pt.r * s}
              width={s}
              height={s}
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth={1.6}
            />
          ))}
        </g>
      );
    }
    case "splitCut":
      if (cell.base === "square") {
        return (
          <g>
            <rect x={12} y={12} width={size - 24} height={size - 24} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
            <line x1={12} y1={12} x2={size - 12} y2={size - 12} stroke={ACCENT} strokeWidth={2.2} strokeDasharray="4 3" />
          </g>
        );
      }
      return (
        <g>
          <circle cx={mid} cy={mid} r={size * 0.33} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
          <line x1={mid - size * 0.36} y1={mid} x2={mid + size * 0.36} y2={mid} stroke={ACCENT} strokeWidth={2.2} strokeDasharray="4 3" />
        </g>
      );
    case "grid3x3Cell": {
      const [tc, tr] = cell.pos;
      const s = (size - 14) / 3;
      const ox = 7;
      const oy = 7;
      return (
        <g>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${c}-${r}`}
                x={ox + c * s}
                y={oy + r * s}
                width={s}
                height={s}
                fill={c === tc && r === tr ? INK : "#FFFFFF"}
                stroke={INK}
                strokeWidth={1.5}
              />
            ))
          )}
        </g>
      );
    }
    default:
      return null;
  }
}

export const FiguralOptionSvg: React.FC<{ cell: CellSpec; size?: number }> = ({ cell, size = 64 }) => (
  <svg viewBox={`0 0 ${size} ${size}`} className="w-14 h-14 mx-auto block" aria-hidden="true">
    {renderCellInner(cell, size)}
  </svg>
);

function renderClockSvg(hour: number, minute: number, mirrored?: boolean, showAngle?: boolean) {
  const r = 46;
  const cx = mirrored ? 64 : 68;
  const cy = 62;
  const minAngle = minute * 6 - 90;
  const hrAngle = (hour % 12) * 30 + minute * 0.5 - 90;
  const hand = (deg: number, len: number, width: number, color = INK) => {
    const rad = (deg * Math.PI) / 180;
    return (
      <line
        x1={cx}
        y1={cy}
        x2={cx + len * Math.cos(rad)}
        y2={cy + len * Math.sin(rad)}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
      />
    );
  };
  const w = mirrored ? 248 : 136;
  return (
    <svg viewBox={`0 0 ${w} 126`} className={mirrored ? "w-full max-w-[260px] h-auto" : "w-36 h-auto"} aria-hidden="true">
      {/* Clock face */}
      <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180;
        const inner = i % 3 === 0 ? r - 9 : r - 5;
        return (
          <line
            key={i}
            x1={cx + inner * Math.cos(a)}
            y1={cy + inner * Math.sin(a)}
            x2={cx + (r - 2) * Math.cos(a)}
            y2={cy + (r - 2) * Math.sin(a)}
            stroke={INK}
            strokeWidth={i % 3 === 0 ? 2.4 : 1.4}
          />
        );
      })}
      {!mirrored && (
        <g fontSize="10" fontWeight="800" fill={MUTED} textAnchor="middle" fontFamily="system-ui, sans-serif">
          <text x={cx} y={cy - r + 19}>12</text>
          <text x={cx + r - 15} y={cy + 3.5}>3</text>
          <text x={cx} y={cy + r - 11}>6</text>
          <text x={cx - r + 15} y={cy + 3.5}>9</text>
        </g>
      )}
      {showAngle && (
        <circle cx={cx} cy={cy} r={14} fill="none" stroke={ACCENT} strokeWidth={2} strokeDasharray="3 2" />
      )}
      {hand(minAngle, r * 0.72, 2.4, ACCENT)}
      {hand(hrAngle, r * 0.48, 3.6, INK)}
      <circle cx={cx} cy={cy} r={3.5} fill={INK} />
      {mirrored && (
        <>
          <text x={cx} y={120} textAnchor="middle" fontSize="10" fontWeight="700" fill={MUTED}>
            Bayangan Cermin
          </text>
          <line x1={126} y1={10} x2={126} y2={116} stroke={ACCENT} strokeWidth={2.5} strokeDasharray="5 4" />
          <circle cx={188} cy={cy} r={r} fill="#F8FAF9" stroke={INK} strokeWidth={2.2} strokeDasharray="4 3" />
          <text x={188} y={cy + 12} textAnchor="middle" fontSize="34" fontWeight="900" fill={INK}>
            ?
          </text>
          <text x={188} y={120} textAnchor="middle" fontSize="10" fontWeight="700" fill={MUTED}>
            Waktu Asli
          </text>
        </>
      )}
    </svg>
  );
}

function renderIsoCubeGrid(nx: number, ny: number, nz: number, paintColor = "#5EEAD4") {
  // Isometric 3D block: width=nx (right-down), depth=ny (left-down), height=nz (up)
  const scale = Math.min(24, 96 / Math.max(nx + ny, nz * 1.6));
  const cos30 = 0.866;
  const sin30 = 0.5;
  const proj = (x: number, y: number, z: number): [number, number] => [
    (x - y) * cos30 * scale,
    (x + y) * sin30 * scale - z * scale,
  ];
  // Compute bounding box
  const corners = [
    proj(0, 0, 0),
    proj(nx, 0, 0),
    proj(0, ny, 0),
    proj(nx, ny, 0),
    proj(0, 0, nz),
    proj(nx, 0, nz),
    proj(0, ny, nz),
    proj(nx, ny, nz),
  ];
  const minX = Math.min(...corners.map((c) => c[0])) - 14;
  const maxX = Math.max(...corners.map((c) => c[0])) + 14;
  const minY = Math.min(...corners.map((c) => c[1])) - 14;
  const maxY = Math.max(...corners.map((c) => c[1])) + 24;
  const poly = (pts: [number, number][]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

  const lines: React.ReactNode[] = [];
  // Top face (z = nz)
  const topFace = [proj(0, 0, nz), proj(nx, 0, nz), proj(nx, ny, nz), proj(0, ny, nz)];
  // Left-front face (y = ny) -> actually in this projection, x increases right-down, y increases left-down:
  // Visible faces: Top (z=nz), Right-Front (x=nx), Left-Front (y=ny)
  const leftFace = [proj(0, ny, 0), proj(nx, ny, 0), proj(nx, ny, nz), proj(0, ny, nz)];
  const rightFace = [proj(nx, 0, 0), proj(nx, ny, 0), proj(nx, ny, nz), proj(nx, 0, nz)];

  for (let i = 1; i < nx; i++) {
    const a = proj(i, 0, nz), b = proj(i, ny, nz), c = proj(i, ny, 0);
    lines.push(<line key={`tx${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={1.3} />);
    lines.push(<line key={`lx${i}`} x1={b[0]} y1={b[1]} x2={c[0]} y2={c[1]} stroke={INK} strokeWidth={1.3} />);
  }
  for (let j = 1; j < ny; j++) {
    const a = proj(0, j, nz), b = proj(nx, j, nz), c = proj(nx, j, 0);
    lines.push(<line key={`ty${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={1.3} />);
    lines.push(<line key={`ry${j}`} x1={b[0]} y1={b[1]} x2={c[0]} y2={c[1]} stroke={INK} strokeWidth={1.3} />);
  }
  for (let k = 1; k < nz; k++) {
    const a = proj(0, ny, k), b = proj(nx, ny, k), c = proj(nx, 0, k);
    lines.push(<line key={`lz${k}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={1.3} />);
    lines.push(<line key={`rz${k}`} x1={b[0]} y1={b[1]} x2={c[0]} y2={c[1]} stroke={INK} strokeWidth={1.3} />);
  }

  const labelPos = proj(nx / 2, ny, -0.35);

  return (
    <svg
      viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`}
      className="w-44 h-auto"
      aria-hidden="true"
    >
      <polygon points={poly(topFace)} fill={paintColor} fillOpacity={0.35} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={poly(leftFace)} fill={paintColor} fillOpacity={0.55} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={poly(rightFace)} fill={paintColor} fillOpacity={0.78} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      {lines}
      <text
        x={(minX + maxX) / 2}
        y={maxY - 6}
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill={INK}
        fontFamily="system-ui, sans-serif"
      >
        Ukuran {nx} × {ny} × {nz}
      </text>
      <title>{`${nx}x${ny}x${nz} (${labelPos[0].toFixed(0)})`}</title>
    </svg>
  );
}

function renderPyramidStepsSvg(levels: number) {
  const rowH = 26;
  const maxW = levels * 34;
  const w = maxW + 90;
  const h = levels * rowH + 26;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-56 h-auto" aria-hidden="true">
      {Array.from({ length: levels }).map((_, idx) => {
        const n = idx + 1; // 1 at top .. levels at bottom
        const bw = n * 34;
        const x = (maxW - bw) / 2 + 12;
        const y = 10 + idx * rowH;
        return (
          <g key={n}>
            {Array.from({ length: n }).map((__, c) => (
              <rect
                key={c}
                x={x + c * 34}
                y={y}
                width={34}
                height={rowH}
                fill={idx % 2 === 0 ? "#FFFFFF" : "#EDF2EF"}
                stroke={INK}
                strokeWidth={1.8}
              />
            ))}
            <text
              x={maxW + 24}
              y={y + rowH / 2 + 4}
              fontSize="11"
              fontWeight="800"
              fill={ACCENT}
              fontFamily="system-ui, sans-serif"
            >
              {n} × {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function renderDiceSvg(top: number, front: number, right?: number, rolls?: ("FRONT" | "RIGHT")[], stackCount?: number) {
  if (stackCount && stackCount >= 2) {
    const h = stackCount * 46 + 24;
    return (
      <svg viewBox={`0 0 150 ${h}`} className="w-36 h-auto" aria-hidden="true">
        {Array.from({ length: stackCount }).map((_, idx) => {
          const y = 14 + idx * 44;
          const x = 44;
          const s = 42;
          return (
            <g key={idx}>
              <polygon points={`${x},${y} ${x + 14},${y - 10} ${x + s + 14},${y - 10} ${x + s},${y}`} fill="#EDF2EF" stroke={INK} strokeWidth={1.8} />
              <polygon points={`${x + s},${y} ${x + s + 14},${y - 10} ${x + s + 14},${y + s - 10} ${x + s},${y + s}`} fill="#C3D2C8" stroke={INK} strokeWidth={1.8} />
              <rect x={x} y={y} width={s} height={s} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
              {idx === 0 && (
                <text x={x + s / 2 + 7} y={y - 2} textAnchor="middle" fontSize="11" fontWeight="900" fill={ACCENT}>
                  Atas = {top}
                </text>
              )}
              <text x={x + s / 2} y={y + 26} textAnchor="middle" fontSize="13" fontWeight="800" fill={MUTED}>
                Dadu {idx + 1}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 230 116" className="w-56 h-auto" aria-hidden="true">
      <g transform="translate(30,22)">
        <polygon points="0,24 24,4 84,4 60,24" fill="#F8FAF9" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
        <polygon points="60,24 84,4 84,64 60,84" fill="#DDE6E0" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
        <rect x="0" y="24" width="60" height="60" fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
        <text x="42" y="19" textAnchor="middle" fontSize="15" fontWeight="900" fill={ACCENT}>
          {top}
        </text>
        <text x="30" y="61" textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>
          {front}
        </text>
        {right !== undefined && (
          <text x="72" y="50" textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>
            {right}
          </text>
        )}
        <text x="42" y="-3" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={MUTED}>
          ATAS
        </text>
        <text x="30" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={MUTED}>
          DEPAN
        </text>
      </g>
      {rolls && rolls.length > 0 && (
        <g transform="translate(132, 30)">
          <rect x="0" y="0" width="88" height="62" rx="10" fill="#E6F4F0" stroke="#5EEAD4" strokeWidth={1.6} />
          <text x="44" y="19" textAnchor="middle" fontSize="10" fontWeight="800" fill={ACCENT}>
            DIGULINGKAN
          </text>
          {rolls.map((r, i) => (
            <text
              key={i}
              x="44"
              y={36 + i * 16}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={INK}
            >
              {i + 1}. {r === "FRONT" ? "↓ Ke Depan" : "→ Ke Kanan"}
            </text>
          ))}
        </g>
      )}
    </svg>
  );
}

export const FiguralDiagramSvg: React.FC<{ spec: DiagramSpec }> = ({ spec }) => {
  switch (spec.type) {
    case "none":
      return null;

    case "matrix": {
      const rows = spec.rows.length;
      const cols = spec.rows[0]?.length ?? 3;
      const cellSize = 66;
      const hasOp = spec.op && spec.op !== "none";
      const gapX = hasOp ? 24 : 0;
      const gapY = hasOp ? 10 : 0;
      const w = cols * cellSize + (cols - 1) * gapX + 8;
      const h = rows * cellSize + (rows - 1) * gapY + 8;
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-[300px] h-auto" aria-hidden="true">
          {spec.rows.map((row, r) =>
            row.map((cell, c) => {
              const x = 4 + c * (cellSize + gapX);
              const y = 4 + r * (cellSize + gapY);
              const opLabel =
                c === 0
                  ? spec.op === "+"
                    ? "+"
                    : spec.op === "-"
                      ? "−"
                      : spec.op === "&"
                        ? "&"
                        : "→"
                  : c === 1
                    ? spec.op === "+" || spec.op === "-"
                      ? "="
                      : "→"
                    : "";
              return (
                <g key={`${r}-${c}`}>
                  <g transform={`translate(${x},${y})`}>
                    <rect
                      x={0}
                      y={0}
                      width={cellSize}
                      height={cellSize}
                      rx={hasOp ? 6 : 0}
                      fill={cell.type === "qmark" ? "#F8FAF9" : "#FFFFFF"}
                      stroke={INK}
                      strokeWidth={2.2}
                    />
                    {renderCellInner(cell, cellSize)}
                  </g>
                  {hasOp && c < cols - 1 && (
                    <text
                      x={x + cellSize + gapX / 2}
                      y={y + cellSize / 2 + 6}
                      textAnchor="middle"
                      fontSize="16"
                      fontWeight="900"
                      fill={ACCENT}
                    >
                      {opLabel}
                    </text>
                  )}
                </g>
              );
            })
          )}
        </svg>
      );
    }

    case "sequence": {
      const n = spec.items.length;
      const cellSize = n >= 6 ? 54 : 62;
      const gap = spec.connector === "none" ? 10 : 22;
      const hasLabels = Boolean(spec.labels?.length);
      const w = n * cellSize + (n - 1) * gap + 8;
      const h = cellSize + (hasLabels ? 24 : 8);
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-[440px] h-auto" aria-hidden="true">
          {spec.items.map((cell, i) => {
            const x = 4 + i * (cellSize + gap);
            const y = 4;
            return (
              <g key={i}>
                <g transform={`translate(${x},${y})`}>
                  <rect
                    x={0}
                    y={0}
                    width={cellSize}
                    height={cellSize}
                    rx={6}
                    fill={cell.type === "qmark" ? "#F8FAF9" : "#FFFFFF"}
                    stroke={INK}
                    strokeWidth={2.2}
                  />
                  {renderCellInner(cell, cellSize)}
                </g>
                {spec.labels?.[i] && (
                  <text
                    x={x + cellSize / 2}
                    y={cellSize + 19}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill={MUTED}
                  >
                    {spec.labels[i]}
                  </text>
                )}
                {i < n - 1 && spec.connector !== "none" && (
                  <path
                    d={`M ${x + cellSize + 4},${y + cellSize / 2} L ${x + cellSize + gap - 4},${y + cellSize / 2} M ${x + cellSize + gap - 9},${y + cellSize / 2 - 4} L ${x + cellSize + gap - 4},${y + cellSize / 2} L ${x + cellSize + gap - 9},${y + cellSize / 2 + 4}`}
                    fill="none"
                    stroke={MUTED}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </g>
            );
          })}
        </svg>
      );
    }

    case "analogy": {
      const box = 64;
      const dCell: CellSpec = spec.d ?? { type: "qmark" };
      const items = [spec.a, spec.b, spec.c, dCell];
      const xs = [6, 94, 194, 282];
      return (
        <svg viewBox="0 0 352 76" className="w-full max-w-[370px] h-auto" aria-hidden="true">
          {items.map((cell, i) => (
            <g key={i} transform={`translate(${xs[i]},6)`}>
              <rect
                x={0}
                y={0}
                width={box}
                height={box}
                rx={6}
                fill={cell.type === "qmark" ? "#F8FAF9" : "#FFFFFF"}
                stroke={INK}
                strokeWidth={2.2}
              />
              {renderCellInner(cell, box)}
            </g>
          ))}
          <text x={82} y={46} textAnchor="middle" fontSize="24" fontWeight="900" fill={INK}>:</text>
          <text x={176} y={46} textAnchor="middle" fontSize="24" fontWeight="900" fill={ACCENT}>=</text>
          <text x={270} y={46} textAnchor="middle" fontSize="24" fontWeight="900" fill={INK}>:</text>
        </svg>
      );
    }

    case "mirror": {
      if (spec.grid2x2) {
        const s = 44;
        if (spec.axis === "horizontal") {
          return (
            <svg viewBox="0 0 130 202" className="w-36 h-auto" aria-hidden="true">
              {spec.grid2x2.map((row, r) =>
                row.map((cell, c) => (
                  <g key={`${r}-${c}`} transform={`translate(${21 + c * s},${6 + r * s})`}>
                    <rect x={0} y={0} width={s} height={s} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
                    {renderCellInner(cell, s)}
                  </g>
                ))
              )}
              <line x1={8} y1={104} x2={122} y2={104} stroke={ACCENT} strokeWidth={2.6} strokeDasharray="6 4" />
              <rect x={21} y={114} width={s * 2} height={s * 1.8} rx={6} fill="#F8FAF9" stroke={INK} strokeWidth={2} strokeDasharray="4 3" />
              <text x={65} y={166} textAnchor="middle" fontSize="34" fontWeight="900" fill={INK}>?</text>
            </svg>
          );
        }
      }
      const items = spec.items ?? [];
      const bw = Math.max(120, items.length * 36 + 16);
      if (spec.axis === "vertical") {
        const w = bw * 2 + 34;
        return (
          <svg viewBox={`0 0 ${w} 76`} className="w-full max-w-[360px] h-auto" aria-hidden="true">
            <rect x={6} y={10} width={bw} height={56} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
            {items.map((sh, i) => renderShape(sh, 14 + (i + 0.5) * ((bw - 16) / items.length), 38, 12, i))}
            <line x1={bw + 17} y1={4} x2={bw + 17} y2={72} stroke={ACCENT} strokeWidth={2.6} strokeDasharray="5 4" />
            <rect x={bw + 28} y={10} width={bw} height={56} rx={6} fill="#F8FAF9" stroke={INK} strokeWidth={2} strokeDasharray="4 3" />
            <text x={bw + 28 + bw / 2} y={49} textAnchor="middle" fontSize="30" fontWeight="900" fill={INK}>?</text>
          </svg>
        );
      }
      return (
        <svg viewBox={`0 0 ${bw + 24} 148`} className="w-full max-w-[230px] h-auto" aria-hidden="true">
          <rect x={12} y={8} width={bw} height={52} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
          {items.map((sh, i) => renderShape(sh, 20 + (i + 0.5) * ((bw - 16) / items.length), 34, 12, i))}
          <line x1={4} y1={74} x2={bw + 20} y2={74} stroke={ACCENT} strokeWidth={2.6} strokeDasharray="6 4" />
          <rect x={12} y={88} width={bw} height={52} rx={6} fill="#F8FAF9" stroke={INK} strokeWidth={2} strokeDasharray="4 3" />
          <text x={12 + bw / 2} y={124} textAnchor="middle" fontSize="30" fontWeight="900" fill={INK}>?</text>
        </svg>
      );
    }

    case "grid": {
      const s = spec.cols >= 4 ? 40 : spec.cols === 2 ? 56 : 46;
      const padL = spec.rowLabels ? 24 : 8;
      const padT = spec.colLabels ? 22 : 8;
      const w = padL + spec.cols * s + (spec.rotHint ? 42 : 10);
      const h = padT + spec.rows * s + 10;
      const cellMap = new Map<string, NonNullable<typeof spec.cells>[number]>();
      spec.cells?.forEach((cl) => cellMap.set(`${cl.c},${cl.r}`, cl));
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="w-48 h-auto" aria-hidden="true">
          {spec.colLabels?.map((lbl, c) => (
            <text
              key={`cl${c}`}
              x={padL + c * s + s / 2}
              y={15}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={MUTED}
            >
              {lbl}
            </text>
          ))}
          {spec.rowLabels?.map((lbl, r) => (
            <text
              key={`rl${r}`}
              x={12}
              y={padT + r * s + s / 2 + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={MUTED}
            >
              {lbl}
            </text>
          ))}
          {Array.from({ length: spec.rows }).map((_, r) =>
            Array.from({ length: spec.cols }).map((__, c) => {
              const entry = cellMap.get(`${c},${r}`);
              const x = padL + c * s;
              const y = padT + r * s;
              return (
                <g key={`${c}-${r}`} transform={`translate(${x},${y})`}>
                  <rect
                    x={0}
                    y={0}
                    width={s}
                    height={s}
                    fill={entry?.shaded ? INK : entry?.highlight ? "#E6F4F0" : "#FFFFFF"}
                    stroke={INK}
                    strokeWidth={2}
                  />
                  {entry?.content && renderCellInner(entry.content, s)}
                </g>
              );
            })
          )}
          {spec.rotHint && (
            <g transform={`translate(${padL + spec.cols * s + 20}, ${padT + (spec.rows * s) / 2})`}>
              <path
                d={spec.rotHint === "CW" ? "M -8,-12 A 14,14 0 1 1 -8,12" : "M 8,-12 A 14,14 0 1 0 8,12"}
                fill="none"
                stroke={ACCENT}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
              <text x={0} y={4} textAnchor="middle" fontSize="9.5" fontWeight="900" fill={ACCENT}>
                90°
              </text>
            </g>
          )}
        </svg>
      );
    }

    case "cubeNet": {
      const maxC = Math.max(...spec.cells.map((x) => x.c));
      const maxR = Math.max(...spec.cells.map((x) => x.r));
      const s = 44;
      const w = (maxC + 1) * s + 16;
      const h = (maxR + 1) * s + 16;
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="w-52 h-auto" aria-hidden="true">
          {spec.cells.map((cell, i) => (
            <g key={i} transform={`translate(${8 + cell.c * s},${8 + cell.r * s})`}>
              <rect
                x={0}
                y={0}
                width={s}
                height={s}
                fill={cell.highlight ? "#E6F4F0" : "#FFFFFF"}
                stroke={cell.highlight ? ACCENT : INK}
                strokeWidth={cell.highlight ? 2.6 : 2.1}
              />
              <text
                x={s / 2}
                y={s / 2 + 7}
                textAnchor="middle"
                fontSize="20"
                fontWeight="900"
                fill={cell.highlight ? ACCENT : INK}
                fontFamily="system-ui, sans-serif"
              >
                {cell.label}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    case "clock":
      return renderClockSvg(spec.hour, spec.minute, spec.mirrored, spec.showAngle);

    case "compass": {
      const cx = 78;
      const cy = 74;
      const r = 46;
      const labels: [string, number][] = [
        ["U", -90],
        ["TL", -45],
        ["T", 0],
        ["TG", 45],
        ["S", 90],
        ["BD", 135],
        ["B", 180],
        ["BL", -135],
      ];
      return (
        <svg viewBox="0 0 156 150" className="w-40 h-auto" aria-hidden="true">
          <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
          {labels.map(([lbl, deg]) => {
            const a = (deg * Math.PI) / 180;
            return (
              <g key={lbl}>
                <line
                  x1={cx + (r - 6) * Math.cos(a)}
                  y1={cy + (r - 6) * Math.sin(a)}
                  x2={cx + r * Math.cos(a)}
                  y2={cy + r * Math.sin(a)}
                  stroke={INK}
                  strokeWidth={1.6}
                />
                <text
                  x={cx + (r + 14) * Math.cos(a)}
                  y={cy + (r + 14) * Math.sin(a) + 3.5}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fill={MUTED}
                >
                  {lbl}
                </text>
              </g>
            );
          })}
          {spec.startDeg !== undefined &&
            renderShape({ kind: "arrow", fill: "black", rot: spec.startDeg }, cx, cy, 24)}
          {spec.tokens?.map((t, i) => {
            const a = ((t.deg - 90) * Math.PI) / 180;
            const tx = cx + (r - 14) * Math.cos(a);
            const ty = cy + (r - 14) * Math.sin(a);
            return (
              <g key={i}>
                <circle cx={tx} cy={ty} r={10} fill={t.color ?? ACCENT} />
                <text x={tx} y={ty + 3.5} textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFFFFF">
                  {t.label}
                </text>
              </g>
            );
          })}
          {spec.rotDeg && (
            <text x={cx} y={146} textAnchor="middle" fontSize="10" fontWeight="800" fill={ACCENT}>
              {spec.dir === "CCW" ? "↺" : "↻"} {spec.rotDeg}°{spec.steps ? ` × ${spec.steps}` : ""}
            </text>
          )}
        </svg>
      );
    }

    case "paperFold": {
      const box = 56;
      const steps = spec.folds.length + 2; // folds + punch + ?
      const gap = 18;
      const w = steps * box + (steps - 1) * gap + 12;
      return (
        <svg viewBox={`0 0 ${w} 76`} className="w-full max-w-[360px] h-auto" aria-hidden="true">
          {spec.folds.map((f, idx) => {
            const x = 6 + idx * (box + gap);
            return (
              <g key={idx}>
                <rect x={x} y={10} width={box} height={box} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
                {f === "V" && (
                  <>
                    <rect x={x + box / 2} y={10} width={box / 2} height={box} fill="#DDE6E0" fillOpacity={0.65} />
                    <line x1={x + box / 2} y1={8} x2={x + box / 2} y2={68} stroke={ACCENT} strokeWidth={2} strokeDasharray="4 3" />
                  </>
                )}
                {f === "H" && (
                  <>
                    <rect x={x} y={10 + box / 2} width={box} height={box / 2} fill="#DDE6E0" fillOpacity={0.65} />
                    <line x1={x - 2} y1={10 + box / 2} x2={x + box + 2} y2={10 + box / 2} stroke={ACCENT} strokeWidth={2} strokeDasharray="4 3" />
                  </>
                )}
                {f === "D" && (
                  <>
                    <polygon points={`${x},${10} ${x + box},${10 + box} ${x},${10 + box}`} fill="#DDE6E0" fillOpacity={0.65} />
                    <line x1={x} y1={10} x2={x + box} y2={10 + box} stroke={ACCENT} strokeWidth={2} strokeDasharray="4 3" />
                  </>
                )}
                <text x={x + box + gap / 2} y={43} textAnchor="middle" fontSize="14" fontWeight="900" fill={MUTED}>→</text>
              </g>
            );
          })}
          {/* Punched final folded piece */}
          {(() => {
            const x = 6 + spec.folds.length * (box + gap);
            const qx = x + box + gap;
            return (
              <g>
                {spec.folds[0] === "D" ? (
                  <polygon points={`${x},${10} ${x + box},${10} ${x + box},${10 + box}`} fill="#F8FAF9" stroke={INK} strokeWidth={2} />
                ) : (
                  <rect x={x + 8} y={18} width={box - 16} height={box - 16} fill="#F8FAF9" stroke={INK} strokeWidth={2} />
                )}
                {spec.punch === "center" && <circle cx={x + box / 2} cy={38} r={5} fill={RED} />}
                {spec.punch === "center2" && (
                  <>
                    <circle cx={x + box / 2 - 7} cy={34} r={4} fill={RED} />
                    <circle cx={x + box / 2 + 7} cy={44} r={4} fill={RED} />
                  </>
                )}
                {spec.punch === "corner" && (
                  <path d={`M ${x + box - 8},${58} L ${x + box - 20},${58} A 12,12 0 0 1 ${x + box - 8},${46} Z`} fill={RED} />
                )}
                {spec.punch === "diagEdge" && (
                  <polygon points={`${x + 22},${32} ${x + 34},${44} ${x + 34},${32}`} fill={RED} />
                )}
                <text x={x + box + gap / 2} y={43} textAnchor="middle" fontSize="14" fontWeight="900" fill={MUTED}>→</text>
                <rect x={qx} y={10} width={box} height={box} fill="#F8FAF9" stroke={INK} strokeWidth={2} strokeDasharray="4 3" />
                <text x={qx + box / 2} y={48} textAnchor="middle" fontSize="28" fontWeight="900" fill={INK}>?</text>
              </g>
            );
          })()}
        </svg>
      );
    }

    case "cube3dGrid":
      return renderIsoCubeGrid(spec.nx, spec.ny, spec.nz, spec.paintColor);

    case "pyramidSteps":
      return renderPyramidStepsSvg(spec.levels);

    case "dice":
      return renderDiceSvg(spec.top, spec.front, spec.right, spec.rolls, spec.stackCount);

    case "triSplit": {
      const w = 180;
      const h = 128;
      const apexX = w / 2;
      const apexY = 14;
      const baseY = 112;
      const baseL = 20;
      const baseR = w - 20;
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="w-48 h-auto" aria-hidden="true">
          <polygon points={`${apexX},${apexY} ${baseL},${baseY} ${baseR},${baseY}`} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
          {Array.from({ length: spec.parts - 1 }).map((_, i) => {
            const bx = baseL + ((i + 1) * (baseR - baseL)) / spec.parts;
            return <line key={i} x1={apexX} y1={apexY} x2={bx} y2={baseY} stroke={INK} strokeWidth={2} />;
          })}
        </svg>
      );
    }

    case "ortho3d": {
      const views: [string, ShapeSpec][] = [
        ["TAMPAK DEPAN", spec.front],
        ["TAMPAK SAMPING", spec.side],
        ["TAMPAK ATAS", spec.top],
      ];
      return (
        <svg viewBox="0 0 282 96" className="w-full max-w-[320px] h-auto" aria-hidden="true">
          {views.map(([lbl, sh], i) => {
            const x = 6 + i * 92;
            return (
              <g key={lbl} transform={`translate(${x},6)`}>
                <rect x={0} y={0} width={82} height={68} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
                {renderShape(sh, 41, 34, 21)}
                {i === 2 && <circle cx={41} cy={34} r={3.2} fill={INK} />}
                <text x={41} y={84} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={MUTED}>
                  {lbl}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case "pairs": {
      const w = spec.pairs.length * 98 + 10;
      return (
        <svg viewBox={`0 0 ${w} 68`} className="w-full max-w-[330px] h-auto" aria-hidden="true">
          {spec.pairs.map(([a, b], i) => {
            const x = 6 + i * 98;
            return (
              <g key={i} transform={`translate(${x},8)`}>
                <rect x={0} y={0} width={88} height={50} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
                {renderShape(a, 22, 25, 11)}
                <text x={44} y={30} textAnchor="middle" fontSize="14" fontWeight="900" fill={ACCENT}>↔</text>
                {renderShape(b, 66, 25, 11)}
              </g>
            );
          })}
        </svg>
      );
    }

    case "singleBox": {
      const hasRot = Boolean(spec.rotHint);
      const w = hasRot ? 186 : 104;
      return (
        <svg viewBox={`0 0 ${w} 96`} className={hasRot ? "w-48 h-auto" : "w-28 h-auto"} aria-hidden="true">
          <g transform="translate(8,8)">
            <rect x={0} y={0} width={76} height={76} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
            {renderCellInner(spec.content, 76)}
          </g>
          {spec.rotHint && (
            <g transform="translate(100, 18)">
              <rect x={0} y={0} width={78} height={56} rx={8} fill="#E6F4F0" stroke="#5EEAD4" strokeWidth={1.6} />
              <text x={39} y={24} textAnchor="middle" fontSize="18" fontWeight="900" fill={ACCENT}>
                {spec.rotHint.dir === "CCW" ? "↺" : "↻"} {spec.rotHint.deg}°
              </text>
              <text x={39} y={42} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={INK}>
                {spec.rotHint.dir === "CCW" ? "Berlawanan" : "Searah Jam"}
              </text>
            </g>
          )}
          {spec.caption && (
            <text x={w / 2} y={93} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={MUTED}>
              {spec.caption}
            </text>
          )}
        </svg>
      );
    }

    case "mirrorTwice":
      return (
        <svg viewBox="0 0 286 78" className="w-full max-w-[330px] h-auto" aria-hidden="true">
          <g transform="translate(6,8)">
            <rect x={0} y={0} width={60} height={60} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
            {renderShape({ kind: "arrow", fill: "black", rot: spec.startDeg }, 30, 30, 17)}
          </g>
          <line x1={84} y1={6} x2={84} y2={70} stroke={ACCENT} strokeWidth={2.4} strokeDasharray="4 3" />
          <text x={84} y={76} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={ACCENT}>Cermin V</text>
          <rect x={102} y={8} width={60} height={60} rx={6} fill="#F8FAF9" stroke={MUTED} strokeWidth={1.8} strokeDasharray="3 3" />
          <text x={132} y={46} textAnchor="middle" fontSize="22" fontWeight="800" fill={MUTED}>1</text>
          <line x1={174} y1={38} x2={208} y2={38} stroke={ACCENT} strokeWidth={2.4} strokeDasharray="4 3" />
          <text x={191} y={29} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={ACCENT}>Cermin H</text>
          <rect x={220} y={8} width={60} height={60} rx={6} fill="#F8FAF9" stroke={INK} strokeWidth={2.2} strokeDasharray="4 3" />
          <text x={250} y={48} textAnchor="middle" fontSize="30" fontWeight="900" fill={INK}>?</text>
        </svg>
      );

    case "compareTable": {
      const formatMath = (raw: string) =>
        raw
          .replace(/\^2\b/g, "²")
          .replace(/\^3\b/g, "³")
          .replace(/\^4\b/g, "⁴");
      return (
        <div className="w-full min-w-[260px] max-w-[440px] text-[#0D1F1B]">
          {spec.note && (
            <p className="text-xs font-bold text-[#117560] text-center mb-2">{spec.note}</p>
          )}
          <div className="grid grid-cols-2 border-2 border-[#0D1F1B] rounded-xl overflow-hidden text-center">
            <div className="bg-[#0D1F1B] text-white py-2 px-3 text-sm font-extrabold border-r border-slate-600">
              {spec.leftLabel}
            </div>
            <div className="bg-[#0D1F1B] text-white py-2 px-3 text-sm font-extrabold">
              {spec.rightLabel}
            </div>
            <div className="bg-white py-3.5 px-3 text-sm sm:text-base font-extrabold border-r-2 border-[#0D1F1B] flex items-center justify-center">
              {formatMath(spec.leftValue)}
            </div>
            <div className="bg-white py-3.5 px-3 text-sm sm:text-base font-extrabold flex items-center justify-center">
              {formatMath(spec.rightValue)}
            </div>
          </div>
        </div>
      );
    }

    case "seriesTiles":
      return (
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 py-0.5 text-[#0D1F1B]">
          {spec.items.map((item, idx) => {
            const isQ = item === "?" || item === "...";
            return (
              <React.Fragment key={idx}>
                <div
                  className={`min-w-[42px] h-[42px] px-2.5 rounded-lg border-2 flex items-center justify-center text-sm sm:text-base font-extrabold tabular-nums ${
                    isQ
                      ? "border-[#117560] border-dashed bg-[#E6F4F0] text-[#117560]"
                      : "border-[#0D1F1B] bg-white text-[#0D1F1B]"
                  }`}
                >
                  {isQ ? "?" : item}
                </div>
                {idx < spec.items.length - 1 && (
                  <span aria-hidden="true" className="text-xs font-bold text-[#525E59] dark:text-[#9FB2AA] select-none">→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      );

    case "geometry2d": {
      const L = spec.labels;
      if (spec.variant === "rect") {
        return (
          <svg viewBox="0 0 240 132" className="w-56 h-auto" aria-hidden="true">
            <rect x={36} y={24} width={150} height={82} fill="#E6F4F0" stroke={INK} strokeWidth={2.4} />
            <text x={111} y={16} textAnchor="middle" fontSize="12" fontWeight="800" fill={ACCENT}>{L.w}</text>
            <text x={208} y={69} textAnchor="middle" fontSize="12" fontWeight="800" fill={ACCENT}>{L.h}</text>
            <text x={111} y={70} textAnchor="middle" fontSize="11" fontWeight="700" fill={MUTED}>{L.center ?? ""}</text>
          </svg>
        );
      }
      if (spec.variant === "rightTri") {
        return (
          <svg viewBox="0 0 230 140" className="w-52 h-auto" aria-hidden="true">
            <polygon points="48,20 48,112 186,112" fill="#E6F4F0" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
            <rect x={48} y={98} width={14} height={14} fill="none" stroke={INK} strokeWidth={1.8} />
            <text x={24} y={70} textAnchor="middle" fontSize="12" fontWeight="800" fill={ACCENT}>{L.h}</text>
            <text x={117} y={130} textAnchor="middle" fontSize="12" fontWeight="800" fill={ACCENT}>{L.b}</text>
          </svg>
        );
      }
      if (spec.variant === "circle") {
        return (
          <svg viewBox="0 0 180 136" className="w-44 h-auto" aria-hidden="true">
            <circle cx={90} cy={68} r={50} fill="#E6F4F0" stroke={INK} strokeWidth={2.4} />
            <line x1={90} y1={68} x2={140} y2={68} stroke={ACCENT} strokeWidth={2.4} />
            <circle cx={90} cy={68} r={3.5} fill={INK} />
            <text x={115} y={60} textAnchor="middle" fontSize="11" fontWeight="800" fill={ACCENT}>{L.r}</text>
          </svg>
        );
      }
      if (spec.variant === "squareVsRect") {
        return (
          <svg viewBox="0 0 300 128" className="w-full max-w-[310px] h-auto" aria-hidden="true">
            <rect x={24} y={24} width={76} height={76} fill="#E6F4F0" stroke={INK} strokeWidth={2.3} />
            <text x={62} y={66} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>X</text>
            <text x={62} y={116} textAnchor="middle" fontSize="11" fontWeight="800" fill={ACCENT}>{L.xSide}</text>
            <text x={128} y={66} textAnchor="middle" fontSize="13" fontWeight="800" fill={MUTED}>vs</text>
            <rect x={156} y={30} width={114} height={66} fill="#FEF3C7" stroke={INK} strokeWidth={2.3} />
            <text x={213} y={67} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>Y</text>
            <text x={213} y={114} textAnchor="middle" fontSize="11" fontWeight="800" fill={ACCENT}>{L.yW}</text>
            <text x={286} y={67} textAnchor="middle" fontSize="11" fontWeight="800" fill={ACCENT}>{L.yH}</text>
          </svg>
        );
      }
      if (spec.variant === "cuboidDim") {
        return (
          <svg viewBox="0 0 246 146" className="w-60 h-auto" aria-hidden="true">
            <polygon points="36,48 76,22 200,22 160,48" fill="#E6F4F0" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
            <polygon points="160,48 200,22 200,96 160,122" fill="#C3D2C8" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
            <rect x={36} y={48} width={124} height={74} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
            <text x={98} y={138} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={ACCENT}>{L.p}</text>
            <text x={196} y={118} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={ACCENT}>{L.l}</text>
            <text x={224} y={62} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={ACCENT}>{L.t}</text>
          </svg>
        );
      }
      // venn2
      return (
        <svg viewBox="0 0 280 148" className="w-64 h-auto" aria-hidden="true">
          <rect x={6} y={6} width={268} height={136} rx={10} fill="#F8FAF9" stroke={INK} strokeWidth={2} />
          <text x={16} y={24} fontSize="10.5" fontWeight="800" fill={MUTED}>{L.total}</text>
          <circle cx={108} cy={78} r={44} fill="#117560" fillOpacity={0.14} stroke="#117560" strokeWidth={2.3} />
          <circle cx={172} cy={78} r={44} fill="#16A34A" fillOpacity={0.14} stroke="#16A34A" strokeWidth={2.3} />
          <text x={82} y={74} textAnchor="middle" fontSize="11" fontWeight="800" fill="#117560">{L.left}</text>
          <text x={82} y={88} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>{L.leftVal}</text>
          <text x={198} y={74} textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">{L.right}</text>
          <text x={198} y={88} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>{L.rightVal}</text>
          <text x={140} y={84} textAnchor="middle" fontSize="18" fontWeight="900" fill={RED}>?</text>
          <text x={264} y={132} textAnchor="end" fontSize="10.5" fontWeight="800" fill={MUTED}>{L.outside}</text>
        </svg>
      );
    }

    case "barChart": {
      const palette = ["#117560", "#10B981", "#F59E0B", "#EF4444"];
      const allVals = spec.series.flatMap((s) => s.values);
      const rawMax = spec.yMax ?? Math.max(...allVals, 10);
      const maxVal = Math.ceil((rawMax * 1.15) / 10) * 10;
      const padL = 44;
      const padR = 16;
      const padT = 34;
      const padB = 34;
      const chartW = Math.max(280, spec.categories.length * (spec.series.length > 1 ? 66 : 54));
      const chartH = 148;
      const w = padL + chartW + padR;
      const h = padT + chartH + padB + (spec.series.length > 1 ? 18 : 0);
      const groupW = chartW / spec.categories.length;
      const barW = Math.min(28, (groupW * 0.68) / spec.series.length);

      return (
        <div className="w-full max-w-[480px] text-[#0D1F1B]">
          <p className="text-xs sm:text-sm font-extrabold text-center mb-1.5">
            {spec.title} {spec.unit ? <span className="font-semibold text-slate-500">({spec.unit})</span> : null}
          </p>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" aria-hidden="true">
            {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
              const y = padT + chartH * (1 - t);
              const val = Math.round(maxVal * t);
              return (
                <g key={i}>
                  <line x1={padL} y1={y} x2={padL + chartW} y2={y} stroke="#DDE6E0" strokeWidth={1.2} />
                  <text x={padL - 6} y={y + 3.5} textAnchor="end" fontSize="9.5" fontWeight="700" fill={MUTED}>
                    {val}
                  </text>
                </g>
              );
            })}
            <line x1={padL} y1={padT} x2={padL} y2={padT + chartH} stroke={INK} strokeWidth={1.6} />
            <line x1={padL} y1={padT + chartH} x2={padL + chartW} y2={padT + chartH} stroke={INK} strokeWidth={1.6} />
            {spec.categories.map((cat, ci) => {
              const gx = padL + ci * groupW + groupW / 2;
              const totalBarsW = spec.series.length * barW + (spec.series.length - 1) * 4;
              return (
                <g key={cat}>
                  {spec.series.map((s, si) => {
                    const v = s.values[ci] ?? 0;
                    const bh = (v / maxVal) * chartH;
                    const bx = gx - totalBarsW / 2 + si * (barW + 4);
                    const by = padT + chartH - bh;
                    const col = s.color ?? palette[si % palette.length];
                    return (
                      <g key={s.name}>
                        <rect x={bx} y={by} width={barW} height={bh} rx={3} fill={col} />
                        <text x={bx + barW / 2} y={by - 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={INK}>
                          {v}
                        </text>
                      </g>
                    );
                  })}
                  <text x={gx} y={padT + chartH + 16} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK}>
                    {cat}
                  </text>
                </g>
              );
            })}
            {spec.series.length > 1 && (
              <g transform={`translate(${padL}, ${padT + chartH + 34})`}>
                {spec.series.map((s, si) => {
                  const col = s.color ?? palette[si % palette.length];
                  return (
                    <g key={s.name} transform={`translate(${si * 125}, 0)`}>
                      <rect x={0} y={-8} width={10} height={10} rx={2} fill={col} />
                      <text x={14} y={0} fontSize="10" fontWeight="700" fill={INK}>{s.name}</text>
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
        </div>
      );
    }

    case "lineChart": {
      const palette = ["#117560", "#DC2626", "#10B981"];
      const allVals = spec.series.flatMap((s) => s.values);
      const minVal = spec.yMin ?? Math.max(0, Math.floor((Math.min(...allVals) * 0.85) / 10) * 10);
      const maxVal = spec.yMax ?? Math.ceil((Math.max(...allVals) * 1.12) / 10) * 10;
      const span = Math.max(1, maxVal - minVal);
      const padL = 44;
      const padR = 22;
      const padT = 28;
      const padB = 34;
      const chartW = Math.max(280, spec.categories.length * 58);
      const chartH = 144;
      const w = padL + chartW + padR;
      const h = padT + chartH + padB + (spec.series.length > 1 ? 18 : 0);
      const stepX = spec.categories.length > 1 ? chartW / (spec.categories.length - 1) : chartW;
      const px = (i: number) => padL + i * stepX;
      const py = (v: number) => padT + chartH - ((v - minVal) / span) * chartH;

      return (
        <div className="w-full max-w-[480px] text-[#0D1F1B]">
          <p className="text-xs sm:text-sm font-extrabold text-center mb-1.5">
            {spec.title} {spec.unit ? <span className="font-semibold text-slate-500">({spec.unit})</span> : null}
          </p>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" aria-hidden="true">
            {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
              const y = padT + chartH * (1 - t);
              const val = Math.round(minVal + span * t);
              return (
                <g key={i}>
                  <line x1={padL} y1={y} x2={padL + chartW} y2={y} stroke="#DDE6E0" strokeWidth={1.2} />
                  <text x={padL - 6} y={y + 3.5} textAnchor="end" fontSize="9.5" fontWeight="700" fill={MUTED}>
                    {val}
                  </text>
                </g>
              );
            })}
            <line x1={padL} y1={padT} x2={padL} y2={padT + chartH} stroke={INK} strokeWidth={1.6} />
            <line x1={padL} y1={padT + chartH} x2={padL + chartW} y2={padT + chartH} stroke={INK} strokeWidth={1.6} />
            {spec.series.map((s, si) => {
              const col = s.color ?? palette[si % palette.length];
              const pts = s.values.map((v, i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(" ");
              return (
                <g key={s.name}>
                  <polyline points={pts} fill="none" stroke={col} strokeWidth={2.6} strokeLinejoin="round" />
                  {s.values.map((v, i) => (
                    <g key={i}>
                      <circle cx={px(i)} cy={py(v)} r={4.2} fill="#FFFFFF" stroke={col} strokeWidth={2.4} />
                      <text
                        x={px(i)}
                        y={py(v) + (si === 1 ? 15 : -8)}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="800"
                        fill={col}
                      >
                        {v}
                      </text>
                    </g>
                  ))}
                </g>
              );
            })}
            {spec.categories.map((cat, i) => (
              <text key={cat} x={px(i)} y={padT + chartH + 17} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK}>
                {cat}
              </text>
            ))}
            {spec.series.length > 1 && (
              <g transform={`translate(${padL}, ${padT + chartH + 34})`}>
                {spec.series.map((s, si) => {
                  const col = s.color ?? palette[si % palette.length];
                  return (
                    <g key={s.name} transform={`translate(${si * 130}, 0)`}>
                      <line x1={0} y1={-3} x2={14} y2={-3} stroke={col} strokeWidth={3} />
                      <text x={18} y={0} fontSize="10" fontWeight="700" fill={INK}>{s.name}</text>
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
        </div>
      );
    }

    case "pieChart": {
      const palette = ["#117560", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];
      const total = spec.slices.reduce((sum, s) => sum + s.value, 0) || 1;
      const cx = 78;
      const cy = 78;
      const r = 60;
      let startAngle = -90;
      return (
        <div className="w-full max-w-[440px] text-[#0D1F1B]">
          <p className="text-xs sm:text-sm font-extrabold text-center mb-2">{spec.title}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <svg viewBox="0 0 156 156" className="w-36 h-36 shrink-0" aria-hidden="true">
              {spec.slices.map((sl, i) => {
                const sweep = (sl.value / total) * 360;
                const endAngle = startAngle + sweep;
                const largeArc = sweep > 180 ? 1 : 0;
                const rad1 = (startAngle * Math.PI) / 180;
                const rad2 = (endAngle * Math.PI) / 180;
                const x1 = cx + r * Math.cos(rad1);
                const y1 = cy + r * Math.sin(rad1);
                const x2 = cx + r * Math.cos(rad2);
                const y2 = cy + r * Math.sin(rad2);
                const midRad = ((startAngle + sweep / 2) * Math.PI) / 180;
                const lx = cx + r * 0.62 * Math.cos(midRad);
                const ly = cy + r * 0.62 * Math.sin(midRad);
                startAngle = endAngle;
                const col = sl.color ?? palette[i % palette.length];
                return (
                  <g key={sl.label}>
                    <path
                      d={`M ${cx},${cy} L ${x1.toFixed(1)},${y1.toFixed(1)} A ${r},${r} 0 ${largeArc} 1 ${x2.toFixed(1)},${y2.toFixed(1)} Z`}
                      fill={col}
                      stroke="#FFFFFF"
                      strokeWidth={2}
                    />
                    {sweep >= 32 && (
                      <text x={lx} y={ly + 3.5} textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">
                        {sl.display ?? `${sl.value}%`}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            <div className="space-y-1.5 text-xs">
              {spec.slices.map((sl, i) => (
                <div key={sl.label} className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-sm shrink-0 inline-block"
                    style={{ backgroundColor: sl.color ?? palette[i % palette.length] }}
                  />
                  <span className="font-semibold">{sl.label}:</span>
                  <span className="font-extrabold tabular-nums">{sl.display ?? `${sl.value}%`}</span>
                </div>
              ))}
              {spec.totalLabel && (
                <p className="pt-1 text-[11px] font-bold text-[#117560] border-t border-slate-200">
                  {spec.totalLabel}
                </p>
              )}
            </div>
          </div>
        </div>
      );
    }

    case "dataTable":
      return (
        <div className="w-full max-w-[520px] text-[#0D1F1B]">
          <p className="text-xs sm:text-sm font-extrabold text-center mb-2">{spec.title}</p>
          <div className="overflow-x-auto rounded-xl border border-slate-300">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-[#0D1F1B] text-white">
                  {spec.headers.map((hd, i) => (
                    <th
                      key={hd}
                      className={`py-2 px-3 font-bold ${i === 0 ? "text-left" : "text-right"}`}
                    >
                      {hd}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {spec.rows.map((row, ri) => (
                  <tr
                    key={ri}
                    className={ri % 2 === 0 ? "bg-white" : "bg-slate-50"}
                  >
                    {row.map((val, ci) => {
                      const isMystery = val.trim() === "?" || val.trim() === "(?)";
                      return (
                        <td
                          key={ci}
                          className={`py-2 px-3 border-t border-slate-200 ${
                            isMystery
                              ? "bg-[#E6F4F0] text-[#0A5042] font-extrabold text-right tabular-nums"
                              : ci === 0
                                ? "font-bold text-left"
                                : "text-right font-semibold tabular-nums"
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {spec.footnote && (
            <p className="mt-1.5 text-[11px] text-slate-500 text-center font-medium">{spec.footnote}</p>
          )}
        </div>
      );
  }
};
