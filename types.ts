
export interface VideoProject {
  id: string;
  title: string;
  client: string;
  category: 'Talking Head' | 'Viral' | 'Other';
  thumbnail: string;
  videoUrl: string;
}

export interface Client {
  name: string;
  logo: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Reason {
  title: string;
  description: string;
  metric: string;
}
