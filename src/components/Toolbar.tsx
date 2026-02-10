import { Download, Trash2, Undo2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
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
        <TooltipProvider>
            <div className="flex items-center justify-between gap-4 p-4 bg-card border-b">
                <div className="flex items-center gap-6">
                    {/* Visual Class Selector */}
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium">Class:</span>
                        <div className="flex gap-2">
                            {([1, 2, 3] as const).map((classNum) => (
                                <Tooltip key={classNum}>
                                    <TooltipTrigger asChild>
                                        <button
                                            onClick={() => onClassChange(classNum)}
                                            className={`
                                                relative flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all
                                                ${selectedClass === classNum
                                                    ? 'border-primary bg-primary/10 shadow-md scale-105'
                                                    : 'border-border hover:border-primary/50 hover:bg-accent'
                                                }
                                            `}
                                        >
                                            <div
                                                className="w-4 h-4 rounded-full shadow-sm"
                                                style={{ backgroundColor: CLASS_COLORS[classNum] }}
                                            />
                                            <span className="text-sm font-medium">{classNum}</span>
                                            {selectedClass === classNum && (
                                                <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
                                            )}
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Class {classNum}</p>
                                    </TooltipContent>
                                </Tooltip>
                            ))}
                        </div>
                    </div>

                    {/* Status Badges */}
                    <div className="flex items-center gap-2">
                        <Badge variant={polygonCount >= 10 ? 'destructive' : 'secondary'}>
                            {polygonCount}/10 Polygons
                        </Badge>

                        {activePointsCount > 0 && (
                            <Badge variant="outline" className="animate-pulse">
                                {activePointsCount} points (drawing...)
                            </Badge>
                        )}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={onUndoPoint}
                                disabled={activePointsCount === 0}
                            >
                                <Undo2 className="h-4 w-4 mr-2" />
                                Undo Point
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Remove last point (Ctrl+Z)</p>
                        </TooltipContent>
                    </Tooltip>

                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={onClearAll}
                                disabled={polygonCount === 0}
                            >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Clear All
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Delete all polygons</p>
                        </TooltipContent>
                    </Tooltip>

                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button onClick={onExport} disabled={!canExport} size="sm">
                                <Download className="h-4 w-4 mr-2" />
                                Export
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Export annotations (Ctrl+E)</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
            </div>
        </TooltipProvider>
    );
}
