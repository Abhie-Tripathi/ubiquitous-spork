import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { validateFile } from '@/utils/validation-utils';

interface ImageUploaderProps {
    onImageUpload: (file: File, imageUrl: string) => void;
}

export function ImageUploader({ onImageUpload }: ImageUploaderProps) {
    const [isUploading, setIsUploading] = useState(false);

    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            if (acceptedFiles.length === 0) return;

            const file = acceptedFiles[0];
            const validation = validateFile(file);

            if (!validation.valid) {
                alert(validation.error);
                return;
            }

            setIsUploading(true);
            const reader = new FileReader();
            reader.onload = () => {
                // Simulate a slight delay to show the loading state
                setTimeout(() => {
                    onImageUpload(file, reader.result as string);
                    setIsUploading(false);
                }, 300);
            };
            reader.onerror = () => {
                setIsUploading(false);
                alert('Failed to read the image file. Please try again.');
            };
            reader.readAsDataURL(file);
        },
        [onImageUpload]
    );

    const handleExampleImage = async () => {
        try {
            setIsUploading(true);
            const response = await fetch('/example.jpg');
            const blob = await response.blob();
            const file = new File([blob], 'example.jpg', { type: 'image/jpeg' });

            const reader = new FileReader();
            reader.onload = () => {
                setTimeout(() => {
                    onImageUpload(file, reader.result as string);
                    setIsUploading(false);
                }, 300);
            };
            reader.onerror = () => {
                setIsUploading(false);
                alert('Failed to read the example image. Please try again.');
            };
            reader.readAsDataURL(file);
        } catch (error) {
            console.error('Failed to load example image:', error);
            setIsUploading(false);
            alert('Failed to load example image. Please try uploading your own image.');
        }
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/jpeg': ['.jpg', '.jpeg'],
        },
        maxSize: 10 * 1024 * 1024, // 10MB
        multiple: false,
    });

    return (
        <div className="flex flex-col items-center justify-center h-full p-8 relative">
            {/* Loading Overlay */}
            {isUploading && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-4 bg-card/95 backdrop-blur-md border-2 border-primary/20 rounded-2xl p-8 shadow-2xl">
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full animate-pulse" />
                            <Loader2 className="w-16 h-16 text-primary animate-spin relative" />
                        </div>
                        <div className="text-center space-y-2">
                            <h3 className="text-xl font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                                Uploading...
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Processing your image
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <Card
                {...getRootProps()}
                className={`
          w-full max-w-2xl p-12 border-2 border-dashed cursor-pointer
          transition-all duration-300 hover:border-primary hover:bg-accent/50
          ${isDragActive ? 'border-primary bg-accent/50 scale-105' : 'border-muted-foreground/25'}
          ${isUploading ? 'pointer-events-none opacity-50' : ''}
        `}
            >
                <input {...getInputProps()} disabled={isUploading} />
                <div className="flex flex-col items-center justify-center text-center space-y-4">
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                        <div className="relative bg-gradient-to-br from-primary/20 to-primary/10 p-6 rounded-2xl">
                            {isDragActive ? (
                                <Upload className="w-16 h-16 text-primary animate-bounce" />
                            ) : (
                                <ImageIcon className="w-16 h-16 text-primary" />
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-2xl font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                            {isDragActive ? 'Drop your image here' : 'Upload Image to Annotate'}
                        </h3>
                        <p className="text-muted-foreground">
                            Drag & drop or click to select a .jpg or .jpeg file
                        </p>
                    </div>

                    <Alert className="max-w-md">
                        <AlertDescription className="text-sm">
                            <strong>Requirements:</strong>
                            <ul className="mt-2 space-y-1 list-disc list-inside text-left">
                                <li>File format: .jpg or .jpeg only</li>
                                <li>Maximum size: 10MB</li>
                                <li>Up to 10 polygons per image</li>
                            </ul>
                        </AlertDescription>
                    </Alert>
                </div>
            </Card>

            {/* Example Image Button */}
            <div className="mt-6 flex flex-col items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-px w-12 bg-border" />
                    <span>or</span>
                    <div className="h-px w-12 bg-border" />
                </div>
                <Button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleExampleImage();
                    }}
                    variant="outline"
                    size="lg"
                    disabled={isUploading}
                    className="gap-2 hover:bg-primary/10 hover:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Sparkles className="w-4 h-4" />
                    Try Example Image
                </Button>
            </div>
        </div>
    );
}
