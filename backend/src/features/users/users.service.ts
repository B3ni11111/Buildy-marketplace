import { Injectable } from '@nestjs/common';
import { mockUsers, User } from '../../data/users';

@Injectable()
export class UsersService {
  private users = [...mockUsers];

  findAll(): User[] {
    return this.users;
  }

  findById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  findByEmail(email: string): User | undefined {
    return this.users.find(u => u.email === email);
  }

  create(userData: Partial<User>): User {
    const newUser: User = {
      id: `user-${this.users.length + 1}`,
      email: userData.email || '',
      password: userData.password || '',
      firstName: userData.firstName || '',
      lastName: userData.lastName || '',
      phone: userData.phone || '',
      type: userData.type || 'customer',
      address: userData.address || '',
      city: userData.city || '',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  login(email: string, password: string): { success: boolean; user?: User; message: string } {
    const user = this.findByEmail(email);
    if (!user) {
      return { success: false, message: 'User not found' };
    }
    if (user.password !== password) {
      return { success: false, message: 'Invalid password' };
    }
    return { success: true, user, message: 'Login successful' };
  }
}
