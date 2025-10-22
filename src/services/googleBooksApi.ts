import { Book } from '@/data/booksData';

export interface GoogleBook {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    description?: string;
    categories?: string[];
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
    averageRating?: number;
    publishedDate?: string;
  };
}

export async function searchGoogleBooks(query: string): Promise<Book[]> {
  try {
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch books');
    }

    const data = await response.json();
    
    return (data.items || []).map((item: GoogleBook, index: number) => ({
      id: index + 1,
      title: item.volumeInfo.title || 'Unknown Title',
      author: item.volumeInfo.authors?.[0] || 'Unknown Author',
      coverUrl: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || 
                item.volumeInfo.imageLinks?.smallThumbnail?.replace('http:', 'https:') || 
                '/placeholder.svg',
      genres: item.volumeInfo.categories || ['General'],
      description: item.volumeInfo.description || 'No description available.',
      avgRating: item.volumeInfo.averageRating || 3.5,
      yearPublished: item.volumeInfo.publishedDate ? 
            parseInt(item.volumeInfo.publishedDate.split('-')[0]) : 
            new Date().getFullYear(),
    }));
  } catch (error) {
    console.error('Error fetching books:', error);
    return [];
  }
}