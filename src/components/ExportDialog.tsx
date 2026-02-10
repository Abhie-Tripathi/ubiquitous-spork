import { Download, FileJson } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Konva from 'konva';
import type { AnnotationData } from '@/types';
import { exportAnnotatedImage, exportJSON } from '@/utils/export-utils';

interface ExportDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    stageRef: React.RefObject<Konva.Stage | null>;
    annotationData: AnnotationData;
    imageName: string;
}

export function ExportDialog({
    open,
    onOpenChange,
    stageRef,
    annotationData,
    imageName,
}: ExportDialogProps) {
    const handleExportImage = () => {
        if (stageRef.current) {
            exportAnnotatedImage(stageRef.current, imageName);
        }
    };

    const handleExportJSON = () => {
        exportJSON(annotationData, imageName);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Export Annotations</DialogTitle>
                    <DialogDescription>
                        Download your annotated image and annotation data
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <h4 className="text-sm font-medium">Export Options</h4>
                        <div className="grid gap-2">
                            <Button onClick={handleExportImage} className="w-full justify-start">
                                <Download className="mr-2 h-4 w-4" />
                                Download Annotated Image (PNG)
                            </Button>
                            <Button
                                onClick={handleExportJSON}
                                variant="outline"
                                className="w-full justify-start"
                            >
                                <FileJson className="mr-2 h-4 w-4" />
                                Download Annotations (JSON)
                            </Button>
                        </div>
                    </div>

                    <div className="rounded-lg bg-muted p-4">
                        <h4 className="text-sm font-medium mb-2">Annotation Summary</h4>
                        <dl className="space-y-1 text-sm">
                            <div className="flex justify-between">
                                <dt className="text-muted-foreground">Image:</dt>
                                <dd className="font-medium">{imageName}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-muted-foreground">Polygons:</dt>
                                <dd className="font-medium">{annotationData.polygons.length}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-muted-foreground">Dimensions:</dt>
                                <dd className="font-medium">
                                    {annotationData.imageWidth} × {annotationData.imageHeight}
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
