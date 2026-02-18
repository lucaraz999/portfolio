
import { VideoProject, Client, Service, Reason } from './types';

export const CLIENTS: Client[] = [
  { name: 'Brezscales', logo: '' },
  { name: 'TJR', logo: '' },
  { name: 'Rob the Bank', logo: '' }
];

export const PROJECTS: VideoProject[] = [
  // Talking Head
  {
    id: 'talking-head-brezscales',
    title: 'Brez Scales',
    client: 'Brezscales',
    category: 'Talking Head',
    thumbnail: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=400&h=700',
    videoUrl: ''
  },
  {
    id: 'talking-head-rob-the-bank',
    title: 'Rob The Bank',
    client: 'Rob The Bank',
    category: 'Talking Head',
    thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=400&h=700',
    videoUrl: ''
  },
  {
    id: 'talking-head-other',
    title: 'Talking Head',
    client: 'Varicus',
    category: 'Talking Head',
    thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=400&h=700',
    videoUrl: ''
  },

  // Viral
  {
    id: 'viral-tiktok',
    title: 'TikTok',
    client: 'TikTok',
    category: 'Viral',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400&h=700',
    videoUrl: ''
  },
  {
    id: 'viral-instagram',
    title: 'Instagram',
    client: 'Instagram',
    category: 'Viral',
    thumbnail: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?auto=format&fit=crop&q=80&w=400&h=700',
    videoUrl: ''
  },

  // Other
  {
    id: 'other-longform',
    title: 'Long Form',
    client: 'Various',
    category: 'Other',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400&h=700',
    videoUrl: ''
  },
  {
    id: 'other-shortform',
    title: 'Short Form',
    client: 'Various',
    category: 'Other',
    thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44c?auto=format&fit=crop&q=80&w=400&h=700',
    videoUrl: ''
  },
  {
    id: 'other-edits',
    title: 'Edits',
    client: 'Various',
    category: 'Other',
    thumbnail: 'https://images.unsplash.com/photo-1535016120720-40c6874c3b1c?auto=format&fit=crop&q=80&w=400&h=700',
    videoUrl: ''
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Retention Optimization',
    description: 'Structure and pacing designed to maximize watch time. We eliminate the noise and focus on the message.',
    icon: 'Scissors'
  },
  {
    title: 'Visual Clarity',
    description: 'Clean, distraction-free editing. We use effects only when they serve the narrative and improve understanding.',
    icon: 'Layers'
  },
  {
    title: 'Algorithm Strategy',
    description: 'Videos built for specific platforms. We use psychological triggers to stop the scroll and drive engagement.',
    icon: 'Zap'
  },
  {
    title: 'Audio Focus',
    description: '3D sound design and voice enhancement. Professional audio clarity to keep the viewer immersed.',
    icon: 'Music'
  }
];

export const REASONS: Reason[] = [
  {
    title: 'Algorithm Logic',
    description: 'I understand how platforms work. I edit for results, not just aesthetics. Every cut has a purpose.',
    metric: '6M+ Total Views'
  },
  {
    title: 'Professional Workflow',
    description: 'No render delays. No missed deadlines. I use a native 4K DaVinci workflow for maximum efficiency.',
    metric: 'Pro-Grade Delivery'
  },
  {
    title: 'Retention Architecture',
    description: 'I analyze viewer behavior. Every frame is optimized to maintain high engagement from start to finish.',
    metric: '95% Average Retention'
  }
];
