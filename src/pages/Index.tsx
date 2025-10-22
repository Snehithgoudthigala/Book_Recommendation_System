import { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { books, userRatings } from '@/data/booksData';
import {
  recommendBooksByContent,
  recommendBooksForUser,
  recommendBooksHybrid,
} from '@/utils/recommendationEngine';
import { BookCard } from '@/components/BookCard';
import { SearchBar } from '@/components/SearchBar';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [searchMode, setSearchMode] = useState<'title' | 'user'>('title');
  const [searchQuery, setSearchQuery] = useState('');
  const [recommendations, setRecommendations] = useState<typeof books>([]);
  const [recommendationType, setRecommendationType] = useState<string>('');
  const { toast } = useToast();

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      toast({
        title: 'Search query required',
        description: 'Please enter a book title or user ID',
        variant: 'destructive',
      });
      return;
    }

    if (searchMode === 'title') {
      // Content-based search
      const targetBook = books.find((book) =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase())
      );

      if (!targetBook) {
        toast({
          title: 'Book not found',
          description: 'Try searching for classics like "1984" or "Pride and Prejudice"',
          variant: 'destructive',
        });
        return;
      }

      const recs = recommendBooksByContent(targetBook, books, 5);
      setRecommendations(recs);
      setRecommendationType(`Similar to "${targetBook.title}"`);
      
      toast({
        title: 'Recommendations found!',
        description: `Found ${recs.length} books similar to ${targetBook.title}`,
      });
    } else {
      // Collaborative filtering
      const userId = parseInt(searchQuery);
      
      if (isNaN(userId) || userId < 1 || userId > 5) {
        toast({
          title: 'Invalid user ID',
          description: 'Please enter a user ID between 1 and 5',
          variant: 'destructive',
        });
        return;
      }

      const recs = recommendBooksForUser(userId, userRatings, books, 5);
      
      if (recs.length === 0) {
        toast({
          title: 'No recommendations',
          description: 'This user has read everything we can recommend!',
          variant: 'destructive',
        });
        return;
      }

      setRecommendations(recs);
      setRecommendationType(`Personalized for User ${userId}`);
      
      toast({
        title: 'Recommendations found!',
        description: `Found ${recs.length} personalized recommendations`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-gradient-warm p-2">
              <BookOpen className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">BookFinder AI</h1>
              <p className="text-sm text-muted-foreground">
                Discover your next great read
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent-foreground">
                Powered by AI Recommendations
              </span>
            </div>
            <h2 className="mb-3 text-4xl font-bold text-foreground md:text-5xl">
              Find Books You'll Love
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Our intelligent recommendation system analyzes book content and reader preferences
              to suggest your perfect next read
            </p>
          </div>

          <SearchBar
            searchMode={searchMode}
            onSearchModeChange={setSearchMode}
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            onSearch={handleSearch}
          />
        </div>
      </section>

      {/* Results Section */}
      {recommendations.length > 0 && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <h3 className="mb-2 text-2xl font-bold text-foreground">
                Recommended for You
              </h3>
              <p className="text-muted-foreground">{recommendationType}</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {recommendations.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Info Section */}
      {recommendations.length === 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h3 className="mb-8 text-center text-2xl font-bold text-foreground">
                How It Works
              </h3>
              
              <div className="grid gap-8 md:grid-cols-2">
                <div className="rounded-lg border border-border bg-card p-6 shadow-book">
                  <h4 className="mb-3 text-xl font-semibold text-card-foreground">
                    Content-Based Filtering
                  </h4>
                  <p className="text-muted-foreground">
                    Search by book title to find similar books based on genres, themes, 
                    author style, and book descriptions. Perfect for finding more of what you love.
                  </p>
                  <div className="mt-4 rounded-md bg-muted p-3">
                    <p className="text-sm text-muted-foreground">
                      <strong>Try:</strong> "1984", "Harry Potter", "Pride and Prejudice"
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-6 shadow-book">
                  <h4 className="mb-3 text-xl font-semibold text-card-foreground">
                    Collaborative Filtering
                  </h4>
                  <p className="text-muted-foreground">
                    Get personalized recommendations based on reading patterns of users 
                    with similar tastes. Discover books loved by readers like you.
                  </p>
                  <div className="mt-4 rounded-md bg-muted p-3">
                    <p className="text-sm text-muted-foreground">
                      <strong>Try User IDs:</strong> 1 (Classics), 2 (Fantasy), 3 (YA), 4 (Thrillers), 5 (Historical)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Dataset includes 30 popular books • AI-powered recommendations</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
