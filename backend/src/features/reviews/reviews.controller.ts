import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ReviewsService } from './reviews.service';

@Controller('reviews')
export class ReviewsController {
  constructor(private reviewsService: ReviewsService) {}

  @Get()
  getAllReviews() {
    return this.reviewsService.findAll();
  }

  @Get('professional/:professionalId')
  getReviewsForProfessional(@Param('professionalId') professionalId: string) {
    return this.reviewsService.findByProfessional(professionalId);
  }

  @Post()
  createReview(@Body() createReviewDto: any) {
    return this.reviewsService.create(createReviewDto);
  }
}
