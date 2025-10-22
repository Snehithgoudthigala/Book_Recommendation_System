export interface Book {
  id: number;
  title: string;
  author: string;
  genres: string[];
  description: string;
  avgRating: number;
  coverUrl: string;
  yearPublished: number;
}

export interface UserRating {
  userId: number;
  bookId: number;
  rating: number;
}

// Curated dataset of popular books
export const books: Book[] = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genres: ["Fiction", "Classics", "Historical"],
    description: "A gripping tale of racial injustice and childhood innocence in the American South.",
    avgRating: 4.27,
    coverUrl: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
    yearPublished: 1960
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    genres: ["Fiction", "Dystopian", "Classics"],
    description: "A dystopian masterpiece about totalitarianism and surveillance.",
    avgRating: 4.19,
    coverUrl: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    yearPublished: 1949
  },
  {
    id: 3,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genres: ["Romance", "Classics", "Fiction"],
    description: "A timeless romance following Elizabeth Bennet's journey through society and love.",
    avgRating: 4.28,
    coverUrl: "https://covers.openlibrary.org/b/id/8235657-L.jpg",
    yearPublished: 1813
  },
  {
    id: 4,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genres: ["Fiction", "Classics", "Historical"],
    description: "A portrait of the Jazz Age and the American Dream's dark underbelly.",
    avgRating: 3.93,
    coverUrl: "https://covers.openlibrary.org/b/id/7222219-L.jpg",
    yearPublished: 1925
  },
  {
    id: 5,
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    genres: ["Fantasy", "Young Adult", "Adventure"],
    description: "A young wizard discovers his magical heritage and begins his journey at Hogwarts.",
    avgRating: 4.47,
    coverUrl: "https://covers.openlibrary.org/b/id/10521270-L.jpg",
    yearPublished: 1997
  },
  {
    id: 6,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genres: ["Fantasy", "Adventure", "Classics"],
    description: "Bilbo Baggins embarks on an unexpected journey to reclaim a treasure guarded by a dragon.",
    avgRating: 4.28,
    coverUrl: "https://covers.openlibrary.org/b/id/8490181-L.jpg",
    yearPublished: 1937
  },
  {
    id: 7,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    genres: ["Fiction", "Classics", "Coming of Age"],
    description: "Holden Caulfield's journey through teenage angst and alienation in 1950s New York.",
    avgRating: 3.81,
    coverUrl: "https://covers.openlibrary.org/b/id/8235858-L.jpg",
    yearPublished: 1951
  },
  {
    id: 8,
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    genres: ["Fantasy", "Adventure", "Epic"],
    description: "An epic quest to destroy a powerful ring and save Middle-earth from darkness.",
    avgRating: 4.52,
    coverUrl: "https://covers.openlibrary.org/b/id/8455169-L.jpg",
    yearPublished: 1954
  },
  {
    id: 9,
    title: "Animal Farm",
    author: "George Orwell",
    genres: ["Fiction", "Classics", "Political"],
    description: "A satirical allegory about revolution and corruption on a farm.",
    avgRating: 3.98,
    coverUrl: "https://covers.openlibrary.org/b/id/8235398-L.jpg",
    yearPublished: 1945
  },
  {
    id: 10,
    title: "The Book Thief",
    author: "Markus Zusak",
    genres: ["Historical Fiction", "War", "Young Adult"],
    description: "A young girl's life in Nazi Germany, narrated by Death itself.",
    avgRating: 4.38,
    coverUrl: "https://covers.openlibrary.org/b/id/8235345-L.jpg",
    yearPublished: 2005
  },
  {
    id: 11,
    title: "Brave New World",
    author: "Aldous Huxley",
    genres: ["Fiction", "Dystopian", "Science Fiction"],
    description: "A futuristic society where humans are engineered and conditioned for conformity.",
    avgRating: 3.99,
    coverUrl: "https://covers.openlibrary.org/b/id/8220236-L.jpg",
    yearPublished: 1932
  },
  {
    id: 12,
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    genres: ["Romance", "Classics", "Gothic"],
    description: "An orphaned governess finds love and independence in Victorian England.",
    avgRating: 4.14,
    coverUrl: "https://covers.openlibrary.org/b/id/8235555-L.jpg",
    yearPublished: 1847
  },
  {
    id: 13,
    title: "Wuthering Heights",
    author: "Emily Brontë",
    genres: ["Romance", "Classics", "Gothic"],
    description: "A passionate and destructive love story set on the Yorkshire moors.",
    avgRating: 3.88,
    coverUrl: "https://covers.openlibrary.org/b/id/8235667-L.jpg",
    yearPublished: 1847
  },
  {
    id: 14,
    title: "The Chronicles of Narnia",
    author: "C.S. Lewis",
    genres: ["Fantasy", "Young Adult", "Adventure"],
    description: "Children discover a magical world beyond a wardrobe door.",
    avgRating: 4.25,
    coverUrl: "https://covers.openlibrary.org/b/id/8455442-L.jpg",
    yearPublished: 1950
  },
  {
    id: 15,
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    genres: ["Fiction", "Classics", "Philosophical"],
    description: "A psychological exploration of guilt and redemption in 19th century Russia.",
    avgRating: 4.22,
    coverUrl: "https://covers.openlibrary.org/b/id/8235426-L.jpg",
    yearPublished: 1866
  },
  {
    id: 16,
    title: "The Alchemist",
    author: "Paulo Coelho",
    genres: ["Fiction", "Philosophy", "Adventure"],
    description: "A shepherd's mystical journey to find treasure and his personal legend.",
    avgRating: 3.89,
    coverUrl: "https://covers.openlibrary.org/b/id/8235456-L.jpg",
    yearPublished: 1988
  },
  {
    id: 17,
    title: "The Hunger Games",
    author: "Suzanne Collins",
    genres: ["Young Adult", "Dystopian", "Science Fiction"],
    description: "A teenage girl fights for survival in a televised battle to the death.",
    avgRating: 4.32,
    coverUrl: "https://covers.openlibrary.org/b/id/8235411-L.jpg",
    yearPublished: 2008
  },
  {
    id: 18,
    title: "The Da Vinci Code",
    author: "Dan Brown",
    genres: ["Mystery", "Thriller", "Fiction"],
    description: "A symbologist uncovers a secret that could shake the foundations of Christianity.",
    avgRating: 3.89,
    coverUrl: "https://covers.openlibrary.org/b/id/8235467-L.jpg",
    yearPublished: 2003
  },
  {
    id: 19,
    title: "The Kite Runner",
    author: "Khaled Hosseini",
    genres: ["Fiction", "Historical", "Drama"],
    description: "A powerful story of friendship and redemption set in Afghanistan.",
    avgRating: 4.32,
    coverUrl: "https://covers.openlibrary.org/b/id/8235478-L.jpg",
    yearPublished: 2003
  },
  {
    id: 20,
    title: "A Thousand Splendid Suns",
    author: "Khaled Hosseini",
    genres: ["Fiction", "Historical", "Drama"],
    description: "Two Afghan women's intertwined lives across decades of war and hardship.",
    avgRating: 4.40,
    coverUrl: "https://covers.openlibrary.org/b/id/8235489-L.jpg",
    yearPublished: 2007
  },
  {
    id: 21,
    title: "The Girl with the Dragon Tattoo",
    author: "Stieg Larsson",
    genres: ["Mystery", "Thriller", "Crime"],
    description: "A journalist and hacker investigate a decades-old disappearance.",
    avgRating: 4.15,
    coverUrl: "https://covers.openlibrary.org/b/id/8235499-L.jpg",
    yearPublished: 2005
  },
  {
    id: 22,
    title: "Life of Pi",
    author: "Yann Martel",
    genres: ["Fiction", "Adventure", "Fantasy"],
    description: "A boy survives 227 days at sea with a Bengal tiger.",
    avgRating: 3.91,
    coverUrl: "https://covers.openlibrary.org/b/id/8235511-L.jpg",
    yearPublished: 2001
  },
  {
    id: 23,
    title: "The Fault in Our Stars",
    author: "John Green",
    genres: ["Young Adult", "Romance", "Contemporary"],
    description: "Two teenagers with cancer fall in love and search for meaning.",
    avgRating: 4.18,
    coverUrl: "https://covers.openlibrary.org/b/id/8235522-L.jpg",
    yearPublished: 2012
  },
  {
    id: 24,
    title: "Gone Girl",
    author: "Gillian Flynn",
    genres: ["Mystery", "Thriller", "Suspense"],
    description: "A wife's disappearance reveals dark secrets in a seemingly perfect marriage.",
    avgRating: 4.05,
    coverUrl: "https://covers.openlibrary.org/b/id/8235533-L.jpg",
    yearPublished: 2012
  },
  {
    id: 25,
    title: "The Help",
    author: "Kathryn Stockett",
    genres: ["Historical Fiction", "Drama", "Fiction"],
    description: "African American maids in 1960s Mississippi tell their stories.",
    avgRating: 4.45,
    coverUrl: "https://covers.openlibrary.org/b/id/8235544-L.jpg",
    yearPublished: 2009
  },
  {
    id: 26,
    title: "Twilight",
    author: "Stephenie Meyer",
    genres: ["Young Adult", "Romance", "Fantasy"],
    description: "A teenage girl falls for a mysterious vampire in a small town.",
    avgRating: 3.59,
    coverUrl: "https://covers.openlibrary.org/b/id/8235566-L.jpg",
    yearPublished: 2005
  },
  {
    id: 27,
    title: "The Giver",
    author: "Lois Lowry",
    genres: ["Young Adult", "Dystopian", "Science Fiction"],
    description: "A boy discovers the dark truth behind his seemingly perfect society.",
    avgRating: 4.13,
    coverUrl: "https://covers.openlibrary.org/b/id/8235577-L.jpg",
    yearPublished: 1993
  },
  {
    id: 28,
    title: "Divergent",
    author: "Veronica Roth",
    genres: ["Young Adult", "Dystopian", "Science Fiction"],
    description: "In a faction-divided society, a girl discovers she doesn't fit in anywhere.",
    avgRating: 4.15,
    coverUrl: "https://covers.openlibrary.org/b/id/8235588-L.jpg",
    yearPublished: 2011
  },
  {
    id: 29,
    title: "The Road",
    author: "Cormac McCarthy",
    genres: ["Fiction", "Post-Apocalyptic", "Literary"],
    description: "A father and son journey through a desolate, ash-covered America.",
    avgRating: 3.98,
    coverUrl: "https://covers.openlibrary.org/b/id/8235599-L.jpg",
    yearPublished: 2006
  },
  {
    id: 30,
    title: "Slaughterhouse-Five",
    author: "Kurt Vonnegut",
    genres: ["Fiction", "Science Fiction", "War"],
    description: "A soldier becomes unstuck in time during and after World War II.",
    avgRating: 4.09,
    coverUrl: "https://covers.openlibrary.org/b/id/8235611-L.jpg",
    yearPublished: 1969
  }
];

// Simulated user ratings for collaborative filtering
export const userRatings: UserRating[] = [
  // User 1 - Loves classics and literary fiction
  { userId: 1, bookId: 1, rating: 5 },
  { userId: 1, bookId: 2, rating: 5 },
  { userId: 1, bookId: 3, rating: 4 },
  { userId: 1, bookId: 4, rating: 5 },
  { userId: 1, bookId: 15, rating: 5 },
  
  // User 2 - Fantasy enthusiast
  { userId: 2, bookId: 5, rating: 5 },
  { userId: 2, bookId: 6, rating: 5 },
  { userId: 2, bookId: 8, rating: 5 },
  { userId: 2, bookId: 14, rating: 4 },
  
  // User 3 - Young adult fan
  { userId: 3, bookId: 17, rating: 5 },
  { userId: 3, bookId: 23, rating: 5 },
  { userId: 3, bookId: 27, rating: 4 },
  { userId: 3, bookId: 28, rating: 4 },
  
  // User 4 - Thriller lover
  { userId: 4, bookId: 18, rating: 5 },
  { userId: 4, bookId: 21, rating: 5 },
  { userId: 4, bookId: 24, rating: 5 },
  
  // User 5 - Historical fiction reader
  { userId: 5, bookId: 10, rating: 5 },
  { userId: 5, bookId: 19, rating: 5 },
  { userId: 5, bookId: 20, rating: 5 },
  { userId: 5, bookId: 25, rating: 5 },
];
