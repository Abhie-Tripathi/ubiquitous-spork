import type { Polygon } from "@/types";

// Class color mapping - vibrant colors for better visibility
export const CLASS_COLORS = {
  1: "#3b82f6", // Blue
  2: "#10b981", // Green
  3: "#f59e0b", // Amber (changed from purple for better contrast)
};

export const getPolygonProps = (
  polygon: Polygon,
  isSelected: boolean = false,
) => {
  const color = CLASS_COLORS[polygon.class];

  return {
    points: polygon.points.flatMap((p) => [p.x, p.y]),
    stroke: isSelected ? "#ffffff" : color, // White stroke when selected for maximum visibility
    strokeWidth: isSelected ? 4 : 3, // Thicker strokes for better visibility
    fill: `${color}40`, // 25% opacity for better visibility
    closed: polygon.closed,
    opacity: 1, // Full opacity always
    shadowColor: "rgba(0, 0, 0, 0.5)", // Shadow for depth and visibility
    shadowBlur: isSelected ? 12 : 8,
    shadowOffset: { x: 0, y: 2 },
    shadowOpacity: 0.8,
    // Add a white outline for better contrast on dark images
    shadowForStrokeEnabled: true,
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
    strokeWidth: 3, // Thicker for active drawing
    dash: [10, 5],
    closed: false,
    opacity: 1,
    shadowColor: "rgba(0, 0, 0, 0.6)",
    shadowBlur: 10,
    shadowOffset: { x: 0, y: 2 },
    shadowOpacity: 0.8,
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
