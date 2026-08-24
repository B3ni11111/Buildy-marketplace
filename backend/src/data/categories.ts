export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Plumbing',
    description: 'Water pipes, leaks, fixtures',
    icon: '🚰',
  },
  {
    id: 'cat-2',
    name: 'Electrical',
    description: 'Wiring, outlets, lighting',
    icon: '⚡',
  },
  {
    id: 'cat-3',
    name: 'Air Conditioning',
    description: 'AC units, repairs, maintenance',
    icon: '❄️',
  },
];
