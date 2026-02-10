import type { Polygon, Point } from "@/types";
import { Button } from "./ui/button";
import { X } from "lucide-react";
import { useState } from "react";

interface InstructionsProps {
    polygons: Polygon[];
    activePolygon: Point[];
}


const Instructions = ({
    polygons,
    activePolygon,

}: InstructionsProps) => {
    const [open, setOpen] = useState(true);

    if (!open || polygons.length > 0 || activePolygon.length > 0) {
        return null;
    }

    return (
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 bg-card/95 backdrop-blur-sm border rounded-lg p-4 sm:p-6 shadow-xl max-w-[calc(100vw-2rem)] sm:max-w-lg mx-4">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3 flex items-center gap-2">
                    How to Annotate
                </h3>
                <Button size="icon-sm" variant="ghost" onClick={() => { setOpen(false) }}>
                    <X className="h-4 w-4" />
                </Button>
            </div>
            <div className="space-y-2 sm:space-y-3">
                <div className="space-y-1.5 sm:space-y-2">
                    <h4 className="text-xs sm:text-sm font-semibold text-primary">Drawing Polygons</h4>
                    <ul className="text-xs sm:text-sm space-y-1 sm:space-y-1.5 text-muted-foreground">
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Click on the image to add points (minimum 3 points)</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Click near the first point or press <kbd className="px-1 sm:px-1.5 py-0.5 bg-muted rounded text-xs">Enter</kbd> / <kbd className="px-1 sm:px-1.5 py-0.5 bg-muted rounded text-xs">Esc</kbd> to complete</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Press <kbd className="px-1 sm:px-1.5 py-0.5 bg-muted rounded text-xs">Ctrl+Z</kbd> to undo last point</span>
                        </li>
                    </ul>
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                    <h4 className="text-xs sm:text-sm font-semibold text-primary">Keyboard Shortcuts</h4>
                    <ul className="text-xs sm:text-sm space-y-1 sm:space-y-1.5 text-muted-foreground">
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Press <kbd className="px-1 sm:px-1.5 py-0.5 bg-muted rounded text-xs">Delete</kbd> to remove selected polygon</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Press <kbd className="px-1 sm:px-1.5 py-0.5 bg-muted rounded text-xs">Ctrl+E</kbd> to export</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Instructions