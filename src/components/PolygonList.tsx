import { Trash2 } from 'lucide-react';
import type { Polygon } from '@/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { CLASS_COLORS } from '@/utils/konva-utils';

interface PolygonListProps {
    polygons: Polygon[];
    selectedPolygonId: string | null;
    onSelectPolygon: (id: string) => void;
    onDeletePolygon: (id: string) => void;
    onChangeClass: (id: string, newClass: 1 | 2 | 3) => void;
}

export function PolygonList({
    polygons,
    selectedPolygonId,
    onSelectPolygon,
    onDeletePolygon,
    onChangeClass,
}: PolygonListProps) {
    if (polygons.length === 0) {
        return (
            <Card className="p-8 bg-muted/30">
                <div className="text-center space-y-2">
                    <p className="text-sm text-muted-foreground">
                        No polygons yet
                    </p>
                    <p className="text-xs text-muted-foreground/70">
                        Click on the canvas to start drawing
                    </p>
                </div>
            </Card>
        );
    }

    return (
        <div className="space-y-2">
            {polygons.map((polygon, index) => (
                <Card
                    key={polygon.id}
                    className={`
                        p-4 cursor-pointer transition-all duration-200
                        hover:shadow-lg hover:scale-[1.02] hover:bg-accent/50
                        ${selectedPolygonId === polygon.id
                            ? 'ring-2 ring-primary shadow-lg bg-primary/5 scale-[1.02]'
                            : 'hover:ring-1 hover:ring-primary/30'
                        }
                    `}
                    onClick={() => onSelectPolygon(polygon.id)}
                >
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 flex-1">
                            {/* Color indicator with glow effect */}
                            <div
                                className="w-5 h-5 rounded-full shadow-md transition-transform hover:scale-110"
                                style={{
                                    backgroundColor: CLASS_COLORS[polygon.class],
                                    boxShadow: `0 0 8px ${CLASS_COLORS[polygon.class]}40`
                                }}
                            />
                            <div className="flex-1">
                                <p className="font-semibold text-sm">Polygon {index + 1}</p>
                                <p className="text-xs text-muted-foreground">
                                    {polygon.points.length} points
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                            <Select
                                value={polygon.class.toString()}
                                onValueChange={(value) => {
                                    onChangeClass(polygon.id, parseInt(value) as 1 | 2 | 3);
                                }}
                            >
                                <SelectTrigger className="w-28 h-8 text-xs">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: CLASS_COLORS[1] }}
                                            />
                                            <span className="text-xs">Class 1</span>
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="2">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: CLASS_COLORS[2] }}
                                            />
                                            <span className="text-xs">Class 2</span>
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="3">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: CLASS_COLORS[3] }}
                                            />
                                            <span className="text-xs">Class 3</span>
                                        </div>
                                    </SelectItem>
                                </SelectContent>
                            </Select>

                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10 transition-colors"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDeletePolygon(polygon.id);
                                }}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
}
