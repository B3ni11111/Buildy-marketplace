import { Injectable } from '@nestjs/common';
import { mockReviews, Review } from '../../data/reviews';

@Injectable()
export class ReviewsService {
  private reviews = [...mockReviews];

  findAll(): Review[] {
    return this.reviews;
  }

  findByProfessional(professionalId: string): Review[] {
    return this.reviews.filter(r => r.professionalId === professionalId);
  }

  findByCustomer(customerId: string): Review[] {
    return this.reviews.filter(r => r.customerId === customerId);
  }

  create(reviewData: Partial<Review>): Review {
    const newReview: Review = {
      id: `review-${this.reviews.length + 1}`,
      serviceRequestId: reviewData.serviceRequestId || '',
      customerId: reviewData.customerId || '',
      professionalId: reviewData.professionalId || '',
      rating: reviewData.rating || 0,
      comment: reviewData.comment || '',
      createdAt: new Date(),
    };
    this.reviews.push(newReview);
    return newReview;
  }
}
