import { Book } from '@/data/booksData';
import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface BookCardProps {
  book: Book;
}

export const BookCard = ({ book }: BookCardProps) => {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-card-hover">
      <CardContent className="p-0">
        <div className="relative aspect-[2/3] overflow-hidden bg-muted">
          <img
            src={book.coverUrl}
            alt={`Cover of ${book.title}`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/300x450/f5f5f5/333333?text=No+Cover';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-secondary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <p className="line-clamp-3 text-sm">{book.description}</p>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="mb-1 line-clamp-2 font-semibold text-card-foreground">
            {book.title}
          </h3>
          <p className="mb-2 text-sm text-muted-foreground">{book.author}</p>
          
          <div className="mb-2 flex flex-wrap gap-1">
            {book.genres.slice(0, 2).map((genre) => (
              <span
                key={genre}
                className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground"
              >
                {genre}
              </span>
            ))}
          </div>
          
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="text-sm font-medium text-card-foreground">
              {book.avgRating.toFixed(2)}
            </span>
            <span className="text-xs text-muted-foreground">
              ({book.yearPublished})
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
