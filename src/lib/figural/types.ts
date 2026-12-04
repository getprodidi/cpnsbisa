export type ShapeFill = "black" | "white" | "gray" | "blue" | "red";
export type ShapeSize = "xs" | "sm" | "md" | "lg";

export type ShapeKind =
  | "circle"
  | "square"
  | "rect"
  | "tri"
  | "diamond"
  | "pent"
  | "hex"
  | "hept"
  | "oct"
  | "dec"
  | "star"
  | "arrow"
  | "dblArrow"
  | "letter"
  | "text"
  | "trapezoid"
  | "parallelogram"
  | "kite"
  | "rhombus"
  | "semiCircle"
  | "quarterCircle"
  | "cube3d"
  | "cuboid3d"
  | "cylinder"
  | "cone"
  | "sphere"
  | "prism3"
  | "prism5"
  | "pyramid3"
  | "pyramid4"
  | "pyramid6"
  | "octahedron"
  | "squareDiag"
  | "circleCross";

export interface ShapeSpec {
  kind: ShapeKind;
  fill?: ShapeFill;
  /** Degrees clockwise; 0 = Up for arrows/triangles unless noted */
  rot?: number;
  size?: ShapeSize;
  text?: string;
}

export type QuadrantPos = "TL" | "TR" | "BR" | "BL" | "C" | "TC" | "BC" | "LC" | "RC";

export type CellSpec =
  | { type: "qmark" }
  | { type: "shape"; shape: ShapeSpec }
  | { type: "nested"; outer: ShapeSpec; inner: ShapeSpec }
  | { type: "row"; items: ShapeSpec[] }
  | { type: "set"; items: ShapeSpec[] }
  | { type: "dots"; count: number; layout?: "grid" | "tri" }
  | { type: "stars"; count: number }
  | { type: "lines"; count: number }
  | { type: "edges"; sides: ("T" | "B" | "L" | "R")[] }
  | { type: "diags"; segs: ("/" | "\\" | "-" | "|")[] }
  | { type: "strip"; cells: ("B" | "W" | "dot" | "tri")[] }
  | { type: "binCircles"; cells: ("B" | "W")[] }
  | { type: "quadrant"; tokens: { pos: QuadrantPos; shape: ShapeSpec }[]; gridLines?: boolean }
  | { type: "counts"; items: { shape: ShapeSpec; count: number }[] }
  | { type: "cubeFaces"; faces: [ShapeSpec, ShapeSpec, ShapeSpec] }
  | { type: "diceFace"; value: number }
  | { type: "miniNet"; cells: { c: number; r: number }[]; invalid?: boolean }
  | { type: "splitCut"; base: "square" | "circle" }
  | { type: "grid3x3Cell"; pos: [number, number] };

export type DiagramSpec =
  | { type: "none" }
  | { type: "matrix"; rows: CellSpec[][]; op?: "+" | "-" | "&" | "arrow" | "none" }
  | { type: "sequence"; items: CellSpec[]; labels?: string[]; connector?: "arrow" | "none" }
  | { type: "analogy"; a: CellSpec; b: CellSpec; c: CellSpec; d?: CellSpec }
  | { type: "mirror"; axis: "vertical" | "horizontal"; items?: ShapeSpec[]; grid2x2?: CellSpec[][] }
  | {
      type: "grid";
      cols: number;
      rows: number;
      colLabels?: string[];
      rowLabels?: string[];
      cells?: { c: number; r: number; content?: CellSpec; shaded?: boolean; highlight?: boolean }[];
      rotHint?: "CW" | "CCW";
      path?: [number, number][];
    }
  | { type: "cubeNet"; cells: { c: number; r: number; label: string; highlight?: boolean }[] }
  | { type: "clock"; hour: number; minute: number; mirrored?: boolean; showAngle?: boolean }
  | {
      type: "compass";
      startDeg?: number;
      rotDeg?: number;
      dir?: "CW" | "CCW";
      steps?: number;
      tokens?: { deg: number; label: string; color?: string; dir?: "CW" | "CCW" }[];
    }
  | { type: "paperFold"; folds: ("V" | "H" | "D")[]; punch: "center" | "center2" | "corner" | "diagEdge" }
  | { type: "cube3dGrid"; nx: number; ny: number; nz: number; paintColor?: string }
  | { type: "pyramidSteps"; levels: number }
  | { type: "dice"; top: number; front: number; right?: number; rolls?: ("FRONT" | "RIGHT")[]; stackCount?: number }
  | { type: "triSplit"; parts: number }
  | { type: "ortho3d"; front: ShapeSpec; side: ShapeSpec; top: ShapeSpec }
  | { type: "pairs"; pairs: [ShapeSpec, ShapeSpec][] }
  | { type: "singleBox"; content: CellSpec; rotHint?: { deg: number; dir: "CW" | "CCW" }; caption?: string }
  | { type: "mirrorTwice"; startDeg: number }
  | {
      type: "compareTable";
      leftLabel: string;
      leftValue: string;
      rightLabel: string;
      rightValue: string;
      note?: string;
    }
  | { type: "seriesTiles"; items: string[] }
  | {
      type: "geometry2d";
      variant: "rect" | "rightTri" | "circle" | "squareVsRect" | "cuboidDim" | "venn2";
      labels: Record<string, string>;
    }
  | {
      type: "barChart";
      title: string;
      unit?: string;
      categories: string[];
      series: { name: string; color?: string; values: number[] }[];
      yMax?: number;
    }
  | {
      type: "lineChart";
      title: string;
      unit?: string;
      categories: string[];
      series: { name: string; color?: string; values: number[] }[];
      yMin?: number;
      yMax?: number;
    }
  | {
      type: "pieChart";
      title: string;
      totalLabel?: string;
      slices: { label: string; value: number; display?: string; color?: string }[];
    }
  | {
      type: "dataTable";
      title: string;
      headers: string[];
      rows: string[][];
      footnote?: string;
    };

export interface QuestionVisualEntry {
  /** Substring or exact match in question.content (case-insensitive) */
  match: string;
  diagram: DiagramSpec;
  /** Optional cleaner stem text when ASCII diagram lines are replaced by SVG */
  cleanPrompt?: string;
  /** Whether options should be rendered as visual SVG cards (when all 5 options resolve) */
  visualOptions?: boolean;
  /** Optional explicit mapping from option.content -> CellSpec */
  optionMap?: Record<string, CellSpec>;
  /** Optional caption mode under visual option boxes: "auto" | "none" | "always" */
  optionCaption?: "auto" | "none" | "always";
}
