// Post types
export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  category: 'poems' | 'stories' | 'thoughts' | 'gallery';
  language: 'hindi' | 'english';
  featuredImage?: string;
  images?: string[];
  video?: string;
  reactions: {
    heart: number;
    clap: number;
    sad: number;
    smile: number;
  };
  likes: number;
  views: number;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  collaborator?: {
    name: string;
    avatar?: string;
    socialLinks?: {
      instagram?: string;
      twitter?: string;
      linkedin?: string;
    };
  };
  createdAt: string;
  updatedAt: string;
}

export interface Language {
  code: 'hindi' | 'english';
  name: string;
  nativeName: string;
}

export interface Theme {
  mode: 'light' | 'dark';
}

export interface Reaction {
  type: 'heart' | 'clap' | 'sad' | 'smile';
  emoji: string;
  label: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  isAdmin: boolean;
}

// Cloudinary types
export interface CloudinaryUploadResult {
  public_id: string;
  secure_url: string;
  url: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
  resource_type: 'image' | 'video';
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

// Category info for navigation
export interface CategoryInfo {
  slug: string;
  name: string;
  nameHindi: string;
  icon: string;
  description: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { slug: 'poems', name: 'Poems', nameHindi: 'कविताएं', icon: '📝', description: 'Beautiful poems in Hindi and English' },
  { slug: 'stories', name: 'Stories', nameHindi: 'कहानियां', icon: '📖', description: 'Engaging stories and narratives' },
  { slug: 'thoughts', name: 'Thoughts', nameHindi: 'विचार', icon: '💭', description: 'Deep thoughts and reflections' },
  { slug: 'gallery', name: 'Gallery', nameHindi: 'गैलरी', icon: '🖼️', description: 'Visual art and photography' },
];

export const LANGUAGES: Language[] = [
  { code: 'hindi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'english', name: 'English', nativeName: 'English' },
];

export const REACTIONS: Reaction[] = [
  { type: 'heart', emoji: '❤️', label: 'Love' },
  { type: 'clap', emoji: '👏', label: 'Applause' },
  { type: 'sad', emoji: '😢', label: 'Sad' },
  { type: 'smile', emoji: '😊', label: 'Happy' },
];
