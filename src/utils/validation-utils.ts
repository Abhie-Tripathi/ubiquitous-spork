const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ["image/jpeg", "image/jpg"];

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export const validateFile = (file: File): ValidationResult => {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: "Only .jpg and .jpeg files are allowed",
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: "File size must be less than 10MB",
    };
  }

  return { valid: true };
};

export const validatePolygonCount = (
  currentCount: number,
): ValidationResult => {
  if (currentCount >= 10) {
    return {
      valid: false,
      error: "Maximum 10 polygons allowed per image",
    };
  }
  return { valid: true };
};

export const validatePolygon = (pointsCount: number): ValidationResult => {
  if (pointsCount < 3) {
    return {
      valid: false,
      error: "A polygon must have at least 3 points",
    };
  }
  return { valid: true };
};
