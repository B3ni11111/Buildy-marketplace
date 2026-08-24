import { Module } from '@nestjs/common';
import { UsersModule } from './features/users/users.module';
import { ProfessionalsModule } from './features/professionals/professionals.module';
import { ServiceRequestsModule } from './features/service-requests/service-requests.module';
import { ReviewsModule } from './features/reviews/reviews.module';
import { CategoriesModule } from './features/categories/categories.module';

@Module({
  imports: [
    UsersModule,
    ProfessionalsModule,
    ServiceRequestsModule,
    ReviewsModule,
    CategoriesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
