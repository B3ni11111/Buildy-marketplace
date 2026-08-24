export type RequestStatus =
  | 'draft'
  | 'submitted'
  | 'sent'
  | 'viewed'
  | 'accepted'
  | 'rejected'
  | 'counter_proposal'
  | 'customer_confirmed'
  | 'connected'
  | 'scheduled'
  | 'in_progress'
  | 'completed'
  | 'reviewed';

export interface ServiceRequest {
  id: string;
  customerId: string;
  category: string;
  description: string;
  location: string;
  city: string;
  preferredDate: string;
  preferredTime: string;
  urgency: 'low' | 'medium' | 'high';
  budgetMin: number;
  budgetMax: number;
  images: string[];
  status: RequestStatus;
  sentToProfessionals: string[];
  acceptedBy: string | null;
  connectedProfessional: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export const mockServiceRequests: ServiceRequest[] = [
  {
    id: 'req-1',
    customerId: 'user-1',
    category: 'cat-1',
    description: 'Leaking kitchen sink, need urgent repair',
    location: '123 Main Street, Apt 5',
    city: 'Tel Aviv',
    preferredDate: '2026-08-19',
    preferredTime: '14:00',
    urgency: 'high',
    budgetMin: 500,
    budgetMax: 1500,
    images: [],
    status: 'accepted',
    sentToProfessionals: ['prof-1'],
    acceptedBy: 'prof-1',
    connectedProfessional: 'prof-1',
    createdAt: new Date('2026-08-17'),
    updatedAt: new Date('2026-08-18'),
  },
  {
    id: 'req-2',
    customerId: 'user-2',
    category: 'cat-2',
    description: 'Need to install new electrical outlet in bedroom',
    location: '456 Oak Avenue, Apt 3',
    city: 'Jerusalem',
    preferredDate: '2026-08-21',
    preferredTime: '10:00',
    urgency: 'low',
    budgetMin: 300,
    budgetMax: 800,
    images: [],
    status: 'sent',
    sentToProfessionals: ['prof-2'],
    acceptedBy: null,
    connectedProfessional: null,
    createdAt: new Date('2026-08-17'),
    updatedAt: new Date('2026-08-17'),
  },
  {
    id: 'req-3',
    customerId: 'user-3',
    category: 'cat-3',
    description: 'AC not cooling properly, need maintenance',
    location: '789 Pine Road, Apt 2',
    city: 'Ramat Gan',
    preferredDate: '2026-08-20',
    preferredTime: '16:00',
    urgency: 'medium',
    budgetMin: 400,
    budgetMax: 1200,
    images: [],
    status: 'submitted',
    sentToProfessionals: [],
    acceptedBy: null,
    connectedProfessional: null,
    createdAt: new Date('2026-08-18'),
    updatedAt: new Date('2026-08-18'),
  },
];
