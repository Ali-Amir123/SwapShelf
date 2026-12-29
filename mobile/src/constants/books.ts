
export type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  condition: string;
  copyType: 'Original' | 'Photocopy';
  estimatedValue: number;
  owner: string;
  location: string;
  coverColor: string;
  coverText: string;
};

export const categories = [
  'All',
  'Fiction',
  'Sci-Fi',
  'Design',
  'Fantasy',
  'Technology',
  'Business',
  'Education',
];

export const sampleBooks: Book[] = [
  {
    id: '1',
    title: 'The Secret History',
    author: 'Donna Tartt',
    category: 'Fiction',
    condition: 'Like New',
    copyType: 'Original',
    estimatedValue: 1600,
    owner: 'Maya Lin',
    location: 'Karachi',
    coverColor: '#B7A58B',
    coverText: 'A NOVEL',
  },
  {
    id: '2',
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'Sci-Fi',
    condition: 'Good',
    copyType: 'Photocopy',
    estimatedValue: 1400,
    owner: 'Alex Rivera',
    location: 'Karachi',
    coverColor: '#C69B55',
    coverText: 'SCIENCE FICTION',
  },
  {
    id: '3',
    title: 'Design of Everyday Things',
    author: 'Don Norman',
    category: 'Design',
    condition: 'Good',
    copyType: 'Original',
    estimatedValue: 1800,
    owner: 'Sarah',
    location: 'Karachi',
    coverColor: '#D5D0C4',
    coverText: 'DESIGN',
  },
  {
    id: '4',
    title: 'Piranesi',
    author: 'Susanna Clarke',
    category: 'Fantasy',
    condition: 'Like New',
    copyType: 'Original',
    estimatedValue: 1500,
    owner: 'Maya Lin',
    location: 'Karachi',
    coverColor: '#33465C',
    coverText: 'A NOVEL',
  },
  {
    id: '5',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Business',
    condition: 'Very Good',
    copyType: 'Original',
    estimatedValue: 1800,
    owner: 'Ahmed',
    location: 'Karachi',
    coverColor: '#476052',
    coverText: 'SMALL CHANGES',
  },
  {
    id: '6',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Technology',
    condition: 'Good',
    copyType: 'Original',
    estimatedValue: 2500,
    owner: 'Usman',
    location: 'Karachi',
    coverColor: '#354C69',
    coverText: 'A HANDBOOK',
  },
];
