import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Sparkles, LogOut } from 'lucide-react';
import { supabase } from '@/integrations/superbase/client';
import { books, userRatings, Book } from '@/data/booksData';
import {
  recommendBooksByContent,
  recommendBooksForUser,
  recommendBooksHybrid,
} from '@/utils/recommendationEngine';
import { BookCard } from '@/components/BookCard';
import { SearchBar } from '@/components/SearchBar';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { searchGoogleBooks } from '@/services/googleBooksApi';
import type { User, Session } from '@supabase/supabase-js';

const Index = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [searchMode, setSearchMode] = useState<'title' | 'user'>('title');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [recommendations, setRecommendations] = useState<Book[]>([]);
  const [recommendationType, setRecommendationType] = useState<string>('');
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  // Auth state management
  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      // Redirect to auth if not logged in
      if (!session) {
        navigate('/auth');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast({
      title: 'Signed out',
      description: 'You have been successfully signed out',
    });
    navigate('/auth');
  };

  // Dynamic search with debouncing
  useEffect(() => {
    if (searchMode === 'title' && searchQuery.trim().length > 2) {
      const timeoutId = setTimeout(async () => {
        setIsSearching(true);
        const results = await searchGoogleBooks(searchQuery);
        setSearchResults(results);
        
        // Generate recommendations based on first result
        if (results.length > 0) {
          const recs = recommendBooksByContent(results[0], results.slice(1), 5);
          setRecommendations(recs);
          setRecommendationType(`AI recommendations based on "${results[0].title}"`);
        } else {
          setRecommendations([]);
        }
        setIsSearching(false);
      }, 500);

      return () => clearTimeout(timeoutId);
    } else {
      setSearchResults([]);
      setRecommendations([]);
    }
  }, [searchQuery, searchMode]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: 'Search query required',
        description: 'Please enter a book title or user ID',
        variant: 'destructive',
      });
      return;
    }

    if (searchMode === 'user') {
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

      setSearchResults([]);
      setRecommendations(recs);
      setRecommendationType(`Personalized for User ${userId}`);
      
      toast({
        title: 'Recommendations found!',
        description: `Found ${recs.length} personalized recommendations`,
      });
    }
  };

  if (!user) {
    return null; // Show nothing while redirecting
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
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
            <div className="flex items-center gap-4">
              <span className="hidden text-sm text-muted-foreground sm:inline">
                {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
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

      {/* Search Results Section */}
      {isSearching && (
        <section className="py-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-muted-foreground">Searching for books...</p>
          </div>
        </section>
      )}

      {searchResults.length > 0 && (
        <section className="py-12 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <h3 className="mb-2 text-2xl font-bold text-foreground">
                Search Results
              </h3>
              <p className="text-muted-foreground">
                Found {searchResults.length} books matching "{searchQuery}"
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {searchResults.slice(0, 10).map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* AI Recommendations Section */}
      {recommendations.length > 0 && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-6 w-6 text-accent" />
                <h3 className="text-2xl font-bold text-foreground">
                  AI-Powered Recommendations
                </h3>
              </div>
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
      {!isSearching && searchResults.length === 0 && recommendations.length === 0 && (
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
                    Search by book title to discover real books from Google Books library. 
                    Our AI analyzes genres, themes, and descriptions to recommend similar titles.
                  </p>
                  <div className="mt-4 rounded-md bg-muted p-3">
                    <p className="text-sm text-muted-foreground">
                      <strong>Try:</strong> "Sapiens", "Atomic Habits", "The Great Gatsby", "Dune"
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
          <p>Powered by Google Books API • AI-driven recommendations • Real-time search</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;