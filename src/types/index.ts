export interface JournalEntry {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  imageUrl: string;
}

export interface Concept {
  id: number;
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

export interface CoreConcept {
  title: string;
  description: string;
}

export interface AiCollaboration {
  id: number;
  title: string;
  type: string;
  conversation: Array<{
    speaker: 'daxon' | 'ai';
    text: string;
  }>;
}

export interface AiTool {
  id: number;
  name: string;
  description: string;
}

export interface Project {
  id: number;
  title: string;
  type: string;
  description: string;
}

export interface Comment {
  id: number;
  author: string;
  avatar: string;
  location: string;
  date: string;
  content: string;
  likes: number;
}

export interface Statistic {
  label: string;
  value: number;
}

export interface ChartData {
  labels: string[];
  humanData: number[];
  aiData: number[];
}
    