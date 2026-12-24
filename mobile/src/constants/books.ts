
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
  'Technology',
  'Business',
  'Science',
  'Education',
];

export const sampleBooks: Book[] = [
  {
    id: '1',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Business',
    condition: 'Like New',
    copyType: 'Original',
    estimatedValue: 1800,
    owner: 'Ahmed',
    location: 'Karachi',
    coverColor: '#476052',
    coverText: 'SMALL CHANGES',
  },
  {
    id: '2',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction',
    condition: 'Good',
    copyType: 'Original',
    estimatedValue: 950,
    owner: 'Sara',
    location: 'Lahore',
    coverColor: '#A66D43',
    coverText: 'FOLLOW YOUR DREAM',
  },
  {
    id: '3',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Technology',
    condition: 'Very Good',
    copyType: 'Original',
    estimatedValue: 2500,
    owner: 'Usman',
    location: 'Karachi',
    coverColor: '#354C69',
    coverText: 'A HANDBOOK',
  },
  {
    id: '4',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Business',
    condition: 'Good',
    copyType: 'Original',
    estimatedValue: 1400,
    owner: 'Hassan',
    location: 'Islamabad',
    coverColor: '#786044',
    coverText: 'TIME AND WEALTH',
  },
  {
    id: '5',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    category: 'Education',
    condition: 'Fair',
    copyType: 'Original',
    estimatedValue: 3200,
    owner: 'Ali',
    location: 'Karachi',
    coverColor: '#6B4D70',
    coverText: 'ALGORITHMS',
  },
  {
    id: '6',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    category: 'Science',
    condition: 'Good',
    copyType: 'Photocopy',
    estimatedValue: 500,
    owner: 'Hamza',
    location: 'Lahore',
    coverColor: '#42566B',
    coverText: 'COSMOLOGY',
  },
];
