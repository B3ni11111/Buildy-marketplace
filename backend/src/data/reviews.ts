export interface Review {
  id: string;
  serviceRequestId: string;
  customerId: string;
  professionalId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export const mockReviews: Review[] = [
  {
    id: 'review-1',
    serviceRequestId: 'req-1',
    customerId: 'user-1',
    professionalId: 'prof-1',
    rating: 5,
    comment: 'Excellent service! Fixed the leak quickly and professionally. Highly recommend!',
    createdAt: new Date('2026-08-18'),
  },
  {
    id: 'review-2',
    serviceRequestId: 'req-2',
    customerId: 'user-2',
    professionalId: 'prof-2',
    rating: 4,
    comment: 'Good work, arrived on time. Could have explained the work a bit more.',
    createdAt: new Date('2026-08-16'),
  },
];
