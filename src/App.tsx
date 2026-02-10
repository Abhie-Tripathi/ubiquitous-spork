import { useState, useRef, useCallback, useEffect } from 'react';
import Konva from 'konva';
import { ImageUploader } from './components/ImageUploader';
import { AnnotationCanvas } from './components/AnnotationCanvas';
import { PolygonList } from './components/PolygonList';
import { Toolbar } from './components/Toolbar';
import { ExportDialog } from './components/ExportDialog';
import type { Polygon, Point, AnnotationData } from './types';
import { validatePolygonCount, validatePolygon } from './utils/validation-utils';
import Instructions from './components/Instructions';

function App() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const [polygons, setPolygons] = useState<Polygon[]>([]);
  const [activePolygon, setActivePolygon] = useState<Point[]>([]);
  const [selectedClass, setSelectedClass] = useState<1 | 2 | 3>(1);
  const [selectedPolygonId, setSelectedPolygonId] = useState<string | null>(null);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [isHoveringFirstPoint, setIsHoveringFirstPoint] = useState(false);
  const stageRef = useRef<Konva.Stage>(null);

  const handleImageUpload = (file: File, url: string) => {
    setImageFile(file);
    setImageUrl(url);
    setPolygons([]);
    setActivePolygon([]);
    setSelectedPolygonId(null);

    // Get image dimensions
    const img = new Image();
    img.src = url;
    img.onload = () => {
      setImageDimensions({ width: img.width, height: img.height });
    };
  };

  const handleAddPoint = useCallback(
    (point: Point) => {
      // Check if we can add more polygons
      if (activePolygon.length === 0) {
        const validation = validatePolygonCount(polygons.length);
        if (!validation.valid) {
          alert(validation.error);
          return;
        }
      }

      setActivePolygon((prev) => [...prev, point]);
    },
    [activePolygon.length, polygons.length]
  );

  const handleCompletePolygon = useCallback(() => {
    const validation = validatePolygon(activePolygon.length);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    const newPolygon: Polygon = {
      id: `polygon-${Date.now()}`,
      points: activePolygon,
      class: selectedClass,
      closed: true,
    };

    setPolygons((prev) => [...prev, newPolygon]);
    setActivePolygon([]);
  }, [activePolygon, selectedClass]);

  const handleUndoPoint = () => {
    setActivePolygon((prev) => prev.slice(0, -1));
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all polygons?')) {
      setPolygons([]);
      setActivePolygon([]);
      setSelectedPolygonId(null);
    }
  };

  const handleDeletePolygon = (id: string) => {
    setPolygons((prev) => prev.filter((p) => p.id !== id));
    if (selectedPolygonId === id) {
      setSelectedPolygonId(null);
    }
  };

  const handleChangeClass = (id: string, newClass: 1 | 2 | 3) => {
    setPolygons((prev) =>
      prev.map((p) => (p.id === id ? { ...p, class: newClass } : p))
    );
  };

  const handleExport = () => {
    setExportDialogOpen(true);
  };

  const annotationData: AnnotationData = {
    imageName: imageFile?.name || 'image',
    imageWidth: imageDimensions.width,
    imageHeight: imageDimensions.height,
    polygons,
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {

      // Export with Ctrl+E
      if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        if (polygons.length > 0) {
          handleExport();
        }
        return;
      }

      // Existing shortcuts
      if (e.key === 'Escape' && activePolygon.length > 0) {
        if (activePolygon.length >= 3) {
          handleCompletePolygon();
        } else {
          setActivePolygon([]);
        }
      } else if (e.key === 'Delete' && selectedPolygonId) {
        handleDeletePolygon(selectedPolygonId);
      } else if (e.key === 'Enter' && activePolygon.length >= 3) {
        handleCompletePolygon();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePolygon, selectedPolygonId, polygons.length, handleCompletePolygon]);

  if (!imageUrl) {
    return (
      <div className="h-screen w-screen bg-linear-to-br from-background via-background to-accent/10">
        <ImageUploader onImageUpload={handleImageUpload} />
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-background">
      <Toolbar
        selectedClass={selectedClass}
        polygonCount={polygons.length}
        activePointsCount={activePolygon.length}
        onClassChange={setSelectedClass}
        onClearAll={handleClearAll}
        onUndoPoint={handleUndoPoint}
        onExport={handleExport}
        canExport={polygons.length > 0}
      />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Sidebar - Desktop */}
        <div className="hidden md:block md:w-[338px] border-r bg-card overflow-y-auto">
          <div className="p-4 space-y-4">
            <div>
              <h2 className="text-lg font-semibold mb-3">Polygons</h2>
              <PolygonList
                polygons={polygons}
                selectedPolygonId={selectedPolygonId}
                onSelectPolygon={setSelectedPolygonId}
                onDeletePolygon={handleDeletePolygon}
                onChangeClass={handleChangeClass}
              />
            </div>
          </div>
        </div>

        {/* Sidebar - Mobile Bottom Sheet */}
        {polygons.length > 0 && (
          <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card border-t shadow-2xl max-h-[40vh] overflow-y-auto">
            <div className="p-3 space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">
                  Polygons ({polygons.length})
                </h2>
              </div>
              <PolygonList
                polygons={polygons}
                selectedPolygonId={selectedPolygonId}
                onSelectPolygon={setSelectedPolygonId}
                onDeletePolygon={handleDeletePolygon}
                onChangeClass={handleChangeClass}
              />
            </div>
          </div>
        )}

        {/* Canvas Area */}
        <div className="flex-1 relative mb-0 md:mb-0">
          <AnnotationCanvas
            imageUrl={imageUrl}
            polygons={polygons}
            activePolygon={activePolygon}
            selectedClass={selectedClass}
            selectedPolygonId={selectedPolygonId}
            onAddPoint={handleAddPoint}
            onSelectPolygon={setSelectedPolygonId}
            onCompletePolygon={handleCompletePolygon}
            stageRef={stageRef}
            onHoverFirstPoint={setIsHoveringFirstPoint}
          />

          {/* Instructions Overlay */}
          <Instructions polygons={polygons} activePolygon={activePolygon} />

          {/* Completion Tooltip - shows when hovering near first point */}
          {isHoveringFirstPoint && activePolygon.length >= 3 && (
            <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce">
              <p className="text-sm font-semibold">✓ Click to complete polygon!</p>
            </div>
          )}

          {/* Active Drawing Hint */}
          {activePolygon.length > 0 && activePolygon.length < 3 && (
            <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-card/95 backdrop-blur-sm border rounded-lg px-4 py-2 shadow-lg">
              <p className="text-sm text-muted-foreground">
                Add {3 - activePolygon.length} more point{3 - activePolygon.length > 1 ? 's' : ''} (minimum 3 required)
              </p>
            </div>
          )}
        </div>


      </div>

      <ExportDialog
        open={exportDialogOpen}
        onOpenChange={setExportDialogOpen}
        stageRef={stageRef}
        annotationData={annotationData}
        imageName={imageFile?.name.replace(/\.[^/.]+$/, '') || 'image'}
      />
    </div>
  );
}

export default App;
