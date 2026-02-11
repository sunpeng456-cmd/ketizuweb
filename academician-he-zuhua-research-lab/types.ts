
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  photoUrl: string;
  description?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
}

export interface Honor {
  year: string;
  title: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  tag: 'Announcement' | 'Research' | 'Award';
}

export interface Publication {
  id: string;
  year: string;
  authors: string;
  title: string;
  journal: string;
  doi?: string;
}

export type Page = 'home' | 'pi' | 'research' | 'team' | 'gallery' | 'admin';
