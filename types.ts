export interface VideoHistoryItem {
  id: string;
  url: string;
  prompt: string;
  imagePreviewUrl?: string;
}

export enum GenerationState {
  IDLE,
  GENERATING,
  SUCCESS,
  ERROR,
}

export type UserRole = 'user' | 'admin';

export interface License {
  key: string;
  userLimit: number | null; // null or 0 means infinite
  assignedUsers: string[];
  expiresAt: string | null;
}
