import { Injectable } from '@nestjs/common';
import { mockProfessionals, Professional } from '../../data/professionals';

@Injectable()
export class ProfessionalsService {
  private professionals = [...mockProfessionals];

  findAll(category?: string, city?: string): Professional[] {
    let results = this.professionals;

    if (category) {
      results = results.filter(p => p.categories.includes(category));
    }

    if (city) {
      results = results.filter(p => p.serviceAreas.includes(city));
    }

    return results;
  }

  findById(id: string): Professional | undefined {
    return this.professionals.find(p => p.id === id);
  }

  findByUserId(userId: string): Professional | undefined {
    return this.professionals.find(p => p.userId === userId);
  }

  create(professionalData: Partial<Professional>): Professional {
    const newProfessional: Professional = {
      id: `prof-${this.professionals.length + 1}`,
      userId: professionalData.userId || '',
      businessName: professionalData.businessName || '',
      description: professionalData.description || '',
      categories: professionalData.categories || [],
      serviceAreas: professionalData.serviceAreas || [],
      rating: 0,
      completedJobs: 0,
      workingHours: professionalData.workingHours || { start: '08:00', end: '18:00' },
      profileImage: professionalData.profileImage || '',
      coverImage: professionalData.coverImage || '',
      verified: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.professionals.push(newProfessional);
    return newProfessional;
  }
}
