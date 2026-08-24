import { Injectable } from '@nestjs/common';
import { mockServiceRequests, ServiceRequest } from '../../data/serviceRequests';

@Injectable()
export class ServiceRequestsService {
  private requests = [...mockServiceRequests];

  findAll(): ServiceRequest[] {
    return this.requests;
  }

  findById(id: string): ServiceRequest | undefined {
    return this.requests.find(r => r.id === id);
  }

  findByCustomer(customerId: string): ServiceRequest[] {
    return this.requests.filter(r => r.customerId === customerId);
  }

  create(requestData: Partial<ServiceRequest>): ServiceRequest {
    const newRequest: ServiceRequest = {
      id: `req-${this.requests.length + 1}`,
      customerId: requestData.customerId || '',
      category: requestData.category || '',
      description: requestData.description || '',
      location: requestData.location || '',
      city: requestData.city || '',
      preferredDate: requestData.preferredDate || '',
      preferredTime: requestData.preferredTime || '',
      urgency: requestData.urgency || 'medium',
      budgetMin: requestData.budgetMin || 0,
      budgetMax: requestData.budgetMax || 0,
      images: requestData.images || [],
      status: 'draft',
      sentToProfessionals: [],
      acceptedBy: null,
      connectedProfessional: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.requests.push(newRequest);
    return newRequest;
  }

  sendToProfessionals(id: string, professionalIds: string[]): ServiceRequest | undefined {
    const request = this.findById(id);
    if (request) {
      request.sentToProfessionals = professionalIds;
      request.status = 'sent';
      request.updatedAt = new Date();
    }
    return request;
  }

  acceptRequest(id: string, professionalId: string): ServiceRequest | undefined {
    const request = this.findById(id);
    if (request) {
      request.acceptedBy = professionalId;
      request.status = 'accepted';
      request.updatedAt = new Date();
    }
    return request;
  }

  rejectRequest(id: string): ServiceRequest | undefined {
    const request = this.findById(id);
    if (request) {
      request.status = 'rejected';
      request.updatedAt = new Date();
    }
    return request;
  }

  confirmRequest(id: string): ServiceRequest | undefined {
    const request = this.findById(id);
    if (request) {
      request.connectedProfessional = request.acceptedBy;
      request.status = 'connected';
      request.updatedAt = new Date();
    }
    return request;
  }
}
