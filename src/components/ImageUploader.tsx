import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { validateFile } from '@/utils/validation-utils';

interface ImageUploaderProps {
    onImageUpload: (file: File, imageUrl: string) => void;
}

export function ImageUploader({ onImageUpload }: ImageUploaderProps) {
    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            if (acceptedFiles.length === 0) return;

            const file = acceptedFiles[0];
            const validation = validateFile(file);

            if (!validation.valid) {
                alert(validation.error);
                return;
            }

            const reader = new FileReader();
            reader.onload = () => {
                onImageUpload(file, reader.result as string);
            };
            reader.readAsDataURL(file);
        },
        [onImageUpload]
    );

    const handleExampleImage = async () => {
        try {
            const response = await fetch('/example.jpg');
            const blob = await response.blob();
            const file = new File([blob], 'example.jpg', { type: 'image/jpeg' });

            const reader = new FileReader();
            reader.onload = () => {
                onImageUpload(file, reader.result as string);
            };
            reader.readAsDataURL(file);
        } catch (error) {
            console.error('Failed to load example image:', error);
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
        <div className="flex flex-col items-center justify-center h-full p-8">
            <Card
                {...getRootProps()}
                className={`
          w-full max-w-2xl p-12 border-2 border-dashed cursor-pointer
          transition-all duration-300 hover:border-primary hover:bg-accent/50
          ${isDragActive ? 'border-primary bg-accent/50 scale-105' : 'border-muted-foreground/25'}
        `}
            >
                <input {...getInputProps()} />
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
                    className="gap-2 hover:bg-primary/10 hover:border-primary transition-all"
                >
                    <Sparkles className="w-4 h-4" />
                    Try Example Image
                </Button>
            </div>
        </div>
    );
}
