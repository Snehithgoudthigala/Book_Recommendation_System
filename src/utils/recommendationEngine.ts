import { Book, UserRating } from '@/data/booksData';

// Text similarity calculation (simplified TF-IDF approach)
function calculateTextSimilarity(text1: string, text2: string): number {
  const words1 = text1.toLowerCase().split(/\s+/);
  const words2 = text2.toLowerCase().split(/\s+/);
  
  const set1 = new Set(words1);
  const set2 = new Set(words2);
  
  const intersection = new Set([...set1].filter(x => set2.has(x)));
  const union = new Set([...set1, ...set2]);
  
  return intersection.size / union.size; // Jaccard similarity
}

// Genre overlap score
function calculateGenreSimilarity(genres1: string[], genres2: string[]): number {
  const set1 = new Set(genres1);
  const set2 = new Set(genres2);
  
  const intersection = new Set([...set1].filter(x => set2.has(x)));
  
  return intersection.size / Math.max(genres1.length, genres2.length);
}

// Content-based similarity score
function calculateContentSimilarity(book1: Book, book2: Book): number {
  const text1 = `${book1.title} ${book1.author} ${book1.description} ${book1.genres.join(' ')}`;
  const text2 = `${book2.title} ${book2.author} ${book2.description} ${book2.genres.join(' ')}`;
  
  const textSim = calculateTextSimilarity(text1, text2);
  const genreSim = calculateGenreSimilarity(book1.genres, book2.genres);
  
  // Weighted combination (genres are more important)
  return textSim * 0.4 + genreSim * 0.6;
}

// Content-based recommendation
export function recommendBooksByContent(
  targetBook: Book,
  allBooks: Book[],
  topN: number = 5
): Book[] {
  const similarities = allBooks
    .filter(book => book.id !== targetBook.id)
    .map(book => ({
      book,
      similarity: calculateContentSimilarity(targetBook, book)
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, topN);
  
  return similarities.map(s => s.book);
}

// Collaborative filtering - User-based
export function recommendBooksForUser(
  userId: number,
  userRatings: UserRating[],
  allBooks: Book[],
  topN: number = 5
): Book[] {
  // Get books the user has already rated
  const userRatedBookIds = new Set(
    userRatings.filter(r => r.userId === userId).map(r => r.bookId)
  );
  
  // Find similar users based on rating overlap
  const otherUsers = Array.from(new Set(userRatings.map(r => r.userId)))
    .filter(uid => uid !== userId);
  
  const userSimilarities = otherUsers.map(otherUserId => {
    const otherUserRatings = userRatings.filter(r => r.userId === otherUserId);
    
    // Calculate similarity based on common books rated
    const commonBooks = otherUserRatings.filter(r => 
      userRatedBookIds.has(r.bookId)
    );
    
    if (commonBooks.length === 0) return { userId: otherUserId, similarity: 0 };
    
    // Simple correlation based on rating differences
    const userRatingsMap = new Map(
      userRatings.filter(r => r.userId === userId).map(r => [r.bookId, r.rating])
    );
    
    const ratingDiffs = commonBooks.map(r => 
      Math.abs(userRatingsMap.get(r.bookId)! - r.rating)
    );
    
    const avgDiff = ratingDiffs.reduce((a, b) => a + b, 0) / ratingDiffs.length;
    const similarity = 1 / (1 + avgDiff); // Convert difference to similarity
    
    return { userId: otherUserId, similarity };
  });
  
  // Get top similar users
  const topSimilarUsers = userSimilarities
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 5);
  
  // Get books rated highly by similar users that target user hasn't read
  const recommendations = new Map<number, number>();
  
  topSimilarUsers.forEach(({ userId: simUserId, similarity }) => {
    userRatings
      .filter(r => r.userId === simUserId && r.rating >= 4 && !userRatedBookIds.has(r.bookId))
      .forEach(r => {
        const currentScore = recommendations.get(r.bookId) || 0;
        recommendations.set(r.bookId, currentScore + r.rating * similarity);
      });
  });
  
  // Sort and get top recommendations
  const sortedRecs = Array.from(recommendations.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([bookId]) => allBooks.find(b => b.id === bookId)!)
    .filter(Boolean);
  
  return sortedRecs;
}

// Hybrid recommendation (combines content-based and collaborative)
export function recommendBooksHybrid(
  targetBook: Book | null,
  userId: number | null,
  userRatings: UserRating[],
  allBooks: Book[],
  topN: number = 5
): Book[] {
  let contentRecs: Book[] = [];
  let collabRecs: Book[] = [];
  
  if (targetBook) {
    contentRecs = recommendBooksByContent(targetBook, allBooks, topN * 2);
  }
  
  if (userId !== null) {
    collabRecs = recommendBooksForUser(userId, userRatings, allBooks, topN * 2);
  }
  
  // Combine and deduplicate
  const combined = new Map<number, { book: Book; score: number }>();
  
  contentRecs.forEach((book, index) => {
    combined.set(book.id, { book, score: (contentRecs.length - index) * 0.5 });
  });
  
  collabRecs.forEach((book, index) => {
    const existing = combined.get(book.id);
    const score = (collabRecs.length - index) * 0.5;
    
    if (existing) {
      existing.score += score;
    } else {
      combined.set(book.id, { book, score });
    }
  });
  
  return Array.from(combined.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, topN)
    .map(({ book }) => book);
}
