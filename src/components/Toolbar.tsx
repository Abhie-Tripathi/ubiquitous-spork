import { Download, Trash2, Undo2 } from 'lucide-react';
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

interface ToolbarProps {
    selectedClass: 1 | 2 | 3;
    polygonCount: number;
    activePointsCount: number;
    onClassChange: (classType: 1 | 2 | 3) => void;
    onClearAll: () => void;
    onUndoPoint: () => void;
    onExport: () => void;
    canExport: boolean;
}

export function Toolbar({
    selectedClass,
    polygonCount,
    activePointsCount,
    onClassChange,
    onClearAll,
    onUndoPoint,
    onExport,
    canExport,
}: ToolbarProps) {
    return (
        <div className="flex items-center justify-between gap-4 p-4 bg-card border-b">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Class:</span>
                    <Select
                        value={selectedClass.toString()}
                        onValueChange={(value) => onClassChange(parseInt(value) as 1 | 2 | 3)}
                    >
                        <SelectTrigger className="w-28">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="1">
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-3 h-3 rounded-full"
                                        style={{ backgroundColor: CLASS_COLORS[1] }}
                                    />
                                    Class 1
                                </div>
                            </SelectItem>
                            <SelectItem value="2">
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-3 h-3 rounded-full"
                                        style={{ backgroundColor: CLASS_COLORS[2] }}
                                    />
                                    Class 2
                                </div>
                            </SelectItem>
                            <SelectItem value="3">
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-3 h-3 rounded-full"
                                        style={{ backgroundColor: CLASS_COLORS[3] }}
                                    />
                                    Class 3
                                </div>
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <Badge variant={polygonCount >= 10 ? 'destructive' : 'secondary'}>
                    {polygonCount}/10 Polygons
                </Badge>

                {activePointsCount > 0 && (
                    <Badge variant="outline">{activePointsCount} points (drawing...)</Badge>
                )}
            </div>

            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={onUndoPoint}
                    disabled={activePointsCount === 0}
                >
                    <Undo2 className="h-4 w-4 mr-2" />
                    Undo Point
                </Button>

                <Button variant="outline" size="sm" onClick={onClearAll} disabled={polygonCount === 0}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear All
                </Button>

                <Button onClick={onExport} disabled={!canExport} size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                </Button>
            </div>
        </div>
    );
}
