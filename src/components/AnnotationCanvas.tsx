import { useRef, useEffect, useState } from 'react';
import { Stage, Layer, Image as KonvaImage, Line, Circle } from 'react-konva';
import Konva from 'konva';
import type { Polygon, Point } from '@/types';
import { getPolygonProps, getActivePolygonProps, scaleStage } from '@/utils/konva-utils';

interface AnnotationCanvasProps {
    imageUrl: string;
    polygons: Polygon[];
    activePolygon: Point[];
    selectedClass: 1 | 2 | 3;
    selectedPolygonId: string | null;
    onAddPoint: (point: Point) => void;
    onSelectPolygon: (id: string | null) => void;
    onCompletePolygon?: () => void;
    stageRef?: React.RefObject<Konva.Stage | null>;
    onHoverFirstPoint?: (isHovering: boolean) => void;
}

export function AnnotationCanvas({
    imageUrl,
    polygons,
    activePolygon,
    selectedClass,
    selectedPolygonId,
    onAddPoint,
    onSelectPolygon,
    onCompletePolygon,
    stageRef,
    onHoverFirstPoint,
}: AnnotationCanvasProps) {
    const [image, setImage] = useState<HTMLImageElement | null>(null);
    const [dimensions, setDimensions] = useState({ width: 800, height: 600, scale: 1 });
    const containerRef = useRef<HTMLDivElement>(null);
    const localStageRef = useRef<Konva.Stage>(null);
    const activeStageRef = stageRef || localStageRef;

    // Load image
    useEffect(() => {
        const img = new window.Image();
        img.src = imageUrl;
        img.onload = () => {
            setImage(img);
            if (containerRef.current) {
                const containerWidth = containerRef.current.offsetWidth - 32;
                const containerHeight = containerRef.current.offsetHeight - 32;
                const scaled = scaleStage(img.width, img.height, containerWidth, containerHeight);
                setDimensions(scaled);
            }
        };
    }, [imageUrl]);

    // Update dimensions on resize
    useEffect(() => {
        const updateDimensions = (imgWidth: number, imgHeight: number) => {
            if (!containerRef.current) return;

            const containerWidth = containerRef.current.offsetWidth - 32;
            const containerHeight = containerRef.current.offsetHeight - 32;

            const scaled = scaleStage(imgWidth, imgHeight, containerWidth, containerHeight);
            setDimensions(scaled);
        };

        if (image) {
            updateDimensions(image.width, image.height);

            const handleResize = () => updateDimensions(image.width, image.height);
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, [image]);

    const [isHoveringFirstPoint, setIsHoveringFirstPoint] = useState(false);

    const handleStageClick = (e: Konva.KonvaEventObject<MouseEvent>) => {
        const stage = e.target.getStage();
        if (!stage) return;

        // Check if clicked on a polygon (has polygonId attribute)
        const polygonId = e.target.attrs.polygonId;

        if (polygonId) {
            // Clicked on a polygon - select it
            onSelectPolygon(polygonId);
            return;
        }

        // Clicked on canvas/image - deselect and add point
        onSelectPolygon(null);

        // Add point to active polygon
        const pos = stage.getPointerPosition();
        if (pos) {
            const point = {
                x: pos.x / dimensions.scale,
                y: pos.y / dimensions.scale,
            };

            // Check if clicking near first point to complete polygon
            if (activePolygon.length >= 3) {
                const firstPoint = activePolygon[0];
                const distance = Math.sqrt(
                    Math.pow(point.x - firstPoint.x, 2) + Math.pow(point.y - firstPoint.y, 2)
                );

                // If within 10 pixels of first point, complete the polygon
                if (distance < 10 / dimensions.scale) {
                    if (onCompletePolygon) {
                        onCompletePolygon();
                    }
                    return;
                }
            }

            onAddPoint(point);
        }
    };

    const handleMouseMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
        const stage = e.target.getStage();
        if (!stage || activePolygon.length < 3) {
            const wasHovering = isHoveringFirstPoint;
            setIsHoveringFirstPoint(false);
            if (wasHovering && onHoverFirstPoint) {
                onHoverFirstPoint(false);
            }
            return;
        }

        const pos = stage.getPointerPosition();
        if (pos) {
            const point = {
                x: pos.x / dimensions.scale,
                y: pos.y / dimensions.scale,
            };

            const firstPoint = activePolygon[0];
            const distance = Math.sqrt(
                Math.pow(point.x - firstPoint.x, 2) + Math.pow(point.y - firstPoint.y, 2)
            );

            const isHovering = distance < 10 / dimensions.scale;
            setIsHoveringFirstPoint(isHovering);
            if (onHoverFirstPoint) {
                onHoverFirstPoint(isHovering);
            }
        }
    };

    if (!image) {
        return (
            <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground">Loading image...</p>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="flex items-center justify-center h-full p-4">
            <Stage
                ref={activeStageRef}
                width={dimensions.width}
                height={dimensions.height}
                scaleX={dimensions.scale}
                scaleY={dimensions.scale}
                onClick={handleStageClick}
                onMouseMove={handleMouseMove}
                className="bg-muted/20 rounded-lg shadow-lg cursor-crosshair"
            >
                <Layer>
                    {/* Background Image */}
                    <KonvaImage image={image} />

                    {/* Completed Polygons */}
                    {polygons.map((polygon) => (
                        <Line
                            key={polygon.id}
                            {...getPolygonProps(polygon, polygon.id === selectedPolygonId)}
                            polygonId={polygon.id}
                        />
                    ))}

                    {/* Show points on selected polygon */}
                    {selectedPolygonId && polygons.find(p => p.id === selectedPolygonId)?.points.map((point, idx) => (
                        <Circle
                            key={`selected-point-${idx}`}
                            x={point.x}
                            y={point.y}
                            radius={5}
                            fill="#ffffff"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            shadowColor="rgba(0, 0, 0, 0.5)"
                            shadowBlur={4}
                            shadowOffset={{ x: 0, y: 1 }}
                        />
                    ))}

                    {/* Active Polygon Preview */}
                    {activePolygon.length > 0 && (
                        <>
                            <Line {...getActivePolygonProps(activePolygon, selectedClass)} />
                            {activePolygon.map((point, idx) => (
                                <Circle
                                    key={idx}
                                    x={point.x}
                                    y={point.y}
                                    radius={idx === 0 && isHoveringFirstPoint ? 8 : 5}
                                    fill={idx === 0 && isHoveringFirstPoint ? "#10b981" : "#fff"}
                                    stroke={idx === 0 && activePolygon.length >= 3 ? "#10b981" : getActivePolygonProps(activePolygon, selectedClass).stroke}
                                    strokeWidth={idx === 0 && isHoveringFirstPoint ? 3 : 2}
                                    shadowColor="rgba(0, 0, 0, 0.6)"
                                    shadowBlur={idx === 0 && isHoveringFirstPoint ? 8 : 4}
                                    shadowOffset={{ x: 0, y: 1 }}
                                />
                            ))}
                        </>
                    )}
                </Layer>
            </Stage>
        </div>
    );
}
