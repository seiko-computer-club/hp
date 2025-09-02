import { createClient } from 'microcms-js-sdk';

export const client = createClient({
  serviceDomain: import.meta.env.MICROCMS_SERVICE_DOMAIN,
  apiKey: import.meta.env.MICROCMS_API_KEY,
});

export interface BlogPost {
  id: string;
  title: string;
  content: string; // This can be HTML from microCMS rich text editor or Markdown
  publishedAt: string;
  category: {
    id: string;
    name: string;
  };
  tags?: {
    id: string;
    name: string;
  }[];
  eyecatch?: {
    url: string;
    width: number;
    height: number;
  };
  // Additional microCMS fields that might be present
  excerpt?: string;
  author?: {
    id: string;
    name: string;
    avatar?: {
      url: string;
    };
  };
  seo?: {
    title?: string;
    description?: string;
    image?: {
      url: string;
    };
  };
}

export interface Category {
  id: string;
  name: string;
}

export const getBlogPosts = async (limit?: number) => {
  try {
    const response = await client.get({
      endpoint: 'blogs',
      queries: {
        limit: limit || 10,
        orders: '-publishedAt',
      },
    });
    return response.contents as BlogPost[];
  } catch (error) {
    console.error('Failed to fetch blog posts:', error);
    return [];
  }
};

export const getBlogPost = async (id: string) => {
  try {
    const response = await client.get({
      endpoint: 'blogs',
      contentId: id,
    });
    
    return response as BlogPost;
  } catch (error) {
    console.error('Failed to fetch blog post:', error);
    return null;
  }
};

export const getCategories = async () => {
  try {
    const response = await client.get({
      endpoint: 'categories',
    });
    return response.contents as Category[];
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    return [];
  }
};