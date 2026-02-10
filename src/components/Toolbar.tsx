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
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 p-3 sm:p-4 bg-card border-b">
                <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                    {/* Visual Class Selector */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        <span className="text-xs sm:text-sm font-medium">Class:</span>
                        <div className="flex gap-1.5 sm:gap-2">
                            {([1, 2, 3] as const).map((classNum) => (
                                <Tooltip key={classNum}>
                                    <TooltipTrigger asChild>
                                        <button
                                            onClick={() => onClassChange(classNum)}
                                            className={`
                                                relative flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg border-2 transition-all
                                                ${selectedClass === classNum
                                                    ? 'border-primary bg-primary/10 shadow-md scale-105'
                                                    : 'border-border hover:border-primary/50 hover:bg-accent'
                                                }
                                            `}
                                        >
                                            <div
                                                className="w-3 h-3 sm:w-4 sm:h-4 rounded-full shadow-sm"
                                                style={{ backgroundColor: CLASS_COLORS[classNum] }}
                                            />
                                            <span className="text-xs sm:text-sm font-medium">{classNum}</span>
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
                        <Badge variant={polygonCount >= 10 ? 'destructive' : 'secondary'} className="text-xs">
                            {polygonCount}/10
                        </Badge>

                        {activePointsCount > 0 && (
                            <Badge variant="outline" className="animate-pulse text-xs">
                                {activePointsCount} pts
                            </Badge>
                        )}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={onUndoPoint}
                                disabled={activePointsCount === 0}
                                className="h-8 px-2 sm:px-3"
                            >
                                <Undo2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-2" />
                                <span className="hidden sm:inline">Undo</span>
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
                                className="h-8 px-2 sm:px-3"
                            >
                                <Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-2" />
                                <span className="hidden sm:inline">Clear</span>
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Delete all polygons</p>
                        </TooltipContent>
                    </Tooltip>

                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                onClick={onExport}
                                disabled={!canExport}
                                size="sm"
                                className="h-8 px-2 sm:px-3"
                            >
                                <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-2" />
                                <span className="hidden sm:inline">Export</span>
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
