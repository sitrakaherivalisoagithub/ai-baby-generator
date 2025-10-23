
export type Gender = 'Boy' | 'Girl';

export interface ParentImage {
  dataUrl: string; // Full data URL for preview
  base64: string;  // Raw base64 data for API
  mimeType: string;
}
