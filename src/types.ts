export interface Expedition {
  id: string;
  title: string;
  description: string;
  category: string;
  tag: string;
  date: string;
  species: string;
  image: string;
  location: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  date: string;
  image: string;
  author: string;
}

export interface AdminLog {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  status: string;
  notes?: string;
}

export interface Inquiry {
  id: string;
  agentName: string;
  email: string;
  interests: string[];
  message: string;
  date: string;
  eNumber?: string;
}
