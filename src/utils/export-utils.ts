import Konva from "konva";
import type { AnnotationData } from "@/types";

export const exportAnnotatedImage = (stage: Konva.Stage, filename: string) => {
  const dataURL = stage.toDataURL({ pixelRatio: 2 });
  downloadFile(dataURL, `${filename}_annotated.png`);
};

export const exportJSON = (data: AnnotationData, filename: string) => {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  downloadFile(url, `${filename}_annotations.json`);
  URL.revokeObjectURL(url);
};

const downloadFile = (url: string, filename: string) => {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
