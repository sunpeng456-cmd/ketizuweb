
import { TeamMember, GalleryItem, Honor, NewsItem, Publication } from './types';

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Dr. Zhang San',
    role: 'Associate Professor',
    email: 'zhangsan@cas.cn',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=400&auto=format&fit=crop',
  },
  {
    id: '2',
    name: 'Li Si',
    role: 'Postdoctoral Fellow',
    email: 'lisi@cas.cn',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&h=400&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Wang Wu',
    role: 'PhD Student',
    email: 'wangwu@cas.cn',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&h=400&auto=format&fit=crop',
  },
  {
    id: '4',
    name: 'Chen Liu',
    role: 'Research Assistant',
    email: 'chenliu@cas.cn',
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&h=400&auto=format&fit=crop',
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'n1',
    date: '2024-05-15',
    title: 'Lab Discovery Published in Nature Plants',
    excerpt: 'Our recent findings on the immune signaling pathway in rice have been accepted for publication.',
    tag: 'Research'
  },
  {
    id: 'n2',
    date: '2024-03-10',
    title: 'Academician He Zuhua to Speak at ISMPMI',
    excerpt: 'Join our PI at the International Society for Molecular Plant-Microbe Interactions conference.',
    tag: 'Announcement'
  },
  {
    id: 'n3',
    date: '2024-01-20',
    title: 'Postdoc Fellowship Grant Awarded',
    excerpt: 'Congratulations to Dr. Li Si for receiving the National Natural Science Foundation fellowship.',
    tag: 'Award'
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'p1',
    year: '2023',
    authors: 'Wang W., Zhang S., He Z.*',
    title: 'Epigenetic priming of plant immunity through histone acetylation',
    journal: 'Nature Plants',
    doi: '10.1038/s41477-023-01456-x'
  },
  {
    id: 'p2',
    year: '2022',
    authors: 'Li S., Chen L., He Z.*',
    title: 'Molecular architecture of the Pigm resistance cluster in rice',
    journal: 'Science',
    doi: '10.1126/science.abm1234'
  },
  {
    id: 'p3',
    year: '2021',
    authors: 'Zhang S., et al., He Z.*',
    title: 'A balance between grain yield and disease resistance',
    journal: 'Molecular Plant',
    doi: '10.1016/j.molp.2021.05.002'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?q=80&w=800&h=600&auto=format&fit=crop', caption: 'Rice Field Research at Hainan Base' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=800&h=600&auto=format&fit=crop', caption: 'Weekly Group Meeting Discussion' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&h=600&auto=format&fit=crop', caption: 'Lab Annual Outing 2023' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=800&h=600&auto=format&fit=crop', caption: 'State-of-the-Art Microscopy Suite' },
];

export const PI_HONORS: Honor[] = [
  { year: '2021', title: 'Member of the Chinese Academy of Sciences (Academician)' },
  { year: '2019', title: 'State Natural Science Award (Second Class)' },
  { year: '2014', title: 'National Advanced Individual in Scientific Research' },
  { year: '2010', title: 'Ho Leung Ho Lee Foundation Prize' },
];
