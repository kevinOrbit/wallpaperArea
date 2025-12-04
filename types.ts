export enum IconType {
  FOLDER = 'FOLDER',
  FILE_IMAGE = 'FILE_IMAGE',
  FILE_DOC = 'FILE_DOC',
  TRASH = 'TRASH'
}

export interface DesktopIconData {
  id: string;
  name: string;
  type: IconType;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  isSelected?: boolean;
}

export interface WallpaperConfig {
  url: string;
  generated: boolean;
}
