
export enum Urgency {
  LOW = 'Low (Within 24h)',
  MEDIUM = 'Medium (Within 4h)',
  HIGH = 'High (Asap)',
}

export enum TaskStatus {
  DRAFT = 'DRAFT',
  POSTED = 'POSTED',
  MATCHED = 'MATCHED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
}

export interface Runner {
  id: string;
  name: string;
  rating: number;
  completedTasks: number;
  isVerified: boolean;
  specialties: string[];
  joinedDate: string;
  bio?: string;
}

export interface NalaTask {
  id: string;
  title: string;
  description: string;
  urgency: Urgency;
  budget: number;
  status: TaskStatus;
  createdAt: string;
  location: string;
  matchedRunner?: Runner;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
