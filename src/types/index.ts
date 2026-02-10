export interface Point {
  x: number;
  y: number;
}

export interface Polygon {
  id: string;
  points: Point[];
  class: 1 | 2 | 3;
  closed: boolean;
}

export interface AnnotationData {
  imageName: string;
  imageWidth: number;
  imageHeight: number;
  polygons: Polygon[];
}
