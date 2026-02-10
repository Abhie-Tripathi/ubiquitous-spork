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
    stageRef?: React.RefObject<Konva.Stage | null>;
}

export function AnnotationCanvas({
    imageUrl,
    polygons,
    activePolygon,
    selectedClass,
    selectedPolygonId,
    onAddPoint,
    onSelectPolygon,
    stageRef,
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
            onAddPoint(point);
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
                className="bg-muted/20 rounded-lg shadow-lg"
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

                    {/* Active Polygon Preview */}
                    {activePolygon.length > 0 && (
                        <>
                            <Line {...getActivePolygonProps(activePolygon, selectedClass)} />
                            {activePolygon.map((point, idx) => (
                                <Circle
                                    key={idx}
                                    x={point.x}
                                    y={point.y}
                                    radius={4}
                                    fill="#fff"
                                    stroke={getActivePolygonProps(activePolygon, selectedClass).stroke}
                                    strokeWidth={2}
                                />
                            ))}
                        </>
                    )}
                </Layer>
            </Stage>
        </div>
    );
}
