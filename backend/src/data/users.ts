export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  type: 'customer' | 'professional';
  address: string;
  city: string;
  createdAt: Date;
  updatedAt: Date;
}

export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'john@example.com',
    password: 'hashed_password_123',
    firstName: 'John',
    lastName: 'Smith',
    phone: '055-1234567',
    type: 'customer',
    address: '123 Main Street',
    city: 'Tel Aviv',
    createdAt: new Date('2026-01-15'),
    updatedAt: new Date('2026-01-15'),
  },
  {
    id: 'user-2',
    email: 'sarah@example.com',
    password: 'hashed_password_456',
    firstName: 'Sarah',
    lastName: 'Johnson',
    phone: '055-9876543',
    type: 'customer',
    address: '456 Oak Avenue',
    city: 'Jerusalem',
    createdAt: new Date('2026-02-01'),
    updatedAt: new Date('2026-02-01'),
  },
  {
    id: 'user-3',
    email: 'michael@example.com',
    password: 'hashed_password_789',
    firstName: 'Michael',
    lastName: 'Brown',
    phone: '055-5555555',
    type: 'customer',
    address: '789 Pine Road',
    city: 'Ramat Gan',
    createdAt: new Date('2026-01-20'),
    updatedAt: new Date('2026-01-20'),
  },
];
