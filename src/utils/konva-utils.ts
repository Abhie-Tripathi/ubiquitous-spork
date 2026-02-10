import type { Polygon } from "@/types";

// Class color mapping
export const CLASS_COLORS = {
  1: "#3b82f6", // Blue
  2: "#10b981", // Green
  3: "#a855f7", // Purple
};

export const getPolygonProps = (
  polygon: Polygon,
  isSelected: boolean = false,
) => {
  const color = CLASS_COLORS[polygon.class];

  return {
    points: polygon.points.flatMap((p) => [p.x, p.y]),
    stroke: color,
    strokeWidth: isSelected ? 3 : 2,
    fill: `${color}33`, // 20% opacity
    closed: polygon.closed,
    opacity: isSelected ? 1 : 0.8,
  };
};

export const getActivePolygonProps = (
  points: { x: number; y: number }[],
  classType: 1 | 2 | 3,
) => {
  const color = CLASS_COLORS[classType];

  return {
    points: points.flatMap((p) => [p.x, p.y]),
    stroke: color,
    strokeWidth: 2,
    dash: [10, 5],
    closed: false,
    opacity: 0.8,
  };
};

export const scaleStage = (
  imageWidth: number,
  imageHeight: number,
  containerWidth: number,
  containerHeight: number,
) => {
  const scale = Math.min(
    containerWidth / imageWidth,
    containerHeight / imageHeight,
    1, // Don't scale up
  );

  return {
    width: imageWidth * scale,
    height: imageHeight * scale,
    scale,
  };
};
