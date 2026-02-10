import { Trash2 } from 'lucide-react';
import type { Polygon } from '@/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
            <Card className="p-6">
                <p className="text-sm text-muted-foreground text-center">
                    No polygons yet. Click on the canvas to start drawing.
                </p>
            </Card>
        );
    }

    return (
        <div className="space-y-2">
            {polygons.map((polygon, index) => (
                <Card
                    key={polygon.id}
                    className={`p-4 cursor-pointer transition-all hover:shadow-md ${selectedPolygonId === polygon.id ? 'ring-2 ring-primary' : ''
                        }`}
                    onClick={() => onSelectPolygon(polygon.id)}
                >
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 flex-1">
                            <div
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: CLASS_COLORS[polygon.class] }}
                            />
                            <div className="flex-1">
                                <p className="font-medium text-sm">Polygon {index + 1}</p>
                                <p className="text-xs text-muted-foreground">
                                    {polygon.points.length} points
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <Select
                                value={polygon.class.toString()}
                                onValueChange={(value) => {
                                    onChangeClass(polygon.id, parseInt(value) as 1 | 2 | 3);
                                }}
                            >
                                <SelectTrigger className="w-28 h-8">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">
                                        <Badge style={{ backgroundColor: CLASS_COLORS[1] }}>Class 1</Badge>
                                    </SelectItem>
                                    <SelectItem value="2">
                                        <Badge style={{ backgroundColor: CLASS_COLORS[2] }}>Class 2</Badge>
                                    </SelectItem>
                                    <SelectItem value="3">
                                        <Badge style={{ backgroundColor: CLASS_COLORS[3] }}>Class 3</Badge>
                                    </SelectItem>
                                </SelectContent>
                            </Select>

                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive hover:text-destructive"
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
