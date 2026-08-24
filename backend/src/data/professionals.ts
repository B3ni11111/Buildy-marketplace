export interface Professional {
  id: string;
  userId: string;
  businessName: string;
  description: string;
  categories: string[];
  serviceAreas: string[];
  rating: number;
  completedJobs: number;
  workingHours: {
    start: string;
    end: string;
  };
  profileImage: string;
  coverImage: string;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const mockProfessionals: Professional[] = [
  {
    id: 'prof-1',
    userId: 'prof-user-1',
    businessName: 'Elite Plumbing Solutions',
    description: 'Experienced plumbing professionals serving Tel Aviv for 15 years',
    categories: ['cat-1'],
    serviceAreas: ['Tel Aviv', 'Ramat Gan', 'Givatayim'],
    rating: 4.8,
    completedJobs: 127,
    workingHours: { start: '08:00', end: '18:00' },
    profileImage: 'https://via.placeholder.com/100',
    coverImage: 'https://via.placeholder.com/500',
    verified: true,
    createdAt: new Date('2025-06-01'),
    updatedAt: new Date('2026-08-01'),
  },
  {
    id: 'prof-2',
    userId: 'prof-user-2',
    businessName: 'Spark Electric',
    description: 'Licensed electricians for residential and commercial work',
    categories: ['cat-2'],
    serviceAreas: ['Jerusalem', 'Bethlehem', 'Ramallah'],
    rating: 4.6,
    completedJobs: 89,
    workingHours: { start: '07:00', end: '17:00' },
    profileImage: 'https://via.placeholder.com/100',
    coverImage: 'https://via.placeholder.com/500',
    verified: true,
    createdAt: new Date('2025-08-15'),
    updatedAt: new Date('2026-08-01'),
  },
  {
    id: 'prof-3',
    userId: 'prof-user-3',
    businessName: 'Cool Air Conditioning',
    description: 'AC installation, repair, and maintenance specialists',
    categories: ['cat-3'],
    serviceAreas: ['Tel Aviv', 'Ramat Gan', 'Petah Tikva'],
    rating: 4.7,
    completedJobs: 156,
    workingHours: { start: '08:00', end: '19:00' },
    profileImage: 'https://via.placeholder.com/100',
    coverImage: 'https://via.placeholder.com/500',
    verified: true,
    createdAt: new Date('2025-05-10'),
    updatedAt: new Date('2026-08-01'),
  },
];
