export interface PricingDetail {
  label: string;
  price: string;
  afterLabel: string;
}

export interface Service {
  id: string;
  name: string;
  iconName: string;
  basePrice: string;
  delivery: string;
  discount: string;
  details: PricingDetail[];
  beforeImage: string;
  afterImage: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  readTime: string;
  image: string;
  tags: string[];
  likes: number;
}
