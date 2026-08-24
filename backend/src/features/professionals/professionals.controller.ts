import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ProfessionalsService } from './professionals.service';

@Controller('professionals')
export class ProfessionalsController {
  constructor(private professionalsService: ProfessionalsService) {}

  @Get()
  getAllProfessionals(@Query('category') category?: string, @Query('city') city?: string) {
    return this.professionalsService.findAll(category, city);
  }

  @Get(':id')
  getProfessionalById(@Param('id') id: string) {
    return this.professionalsService.findById(id);
  }

  @Post()
  createProfessional(@Body() createProfessionalDto: any) {
    return this.professionalsService.create(createProfessionalDto);
  }

  @Get('user/:userId')
  getProfessionalByUserId(@Param('userId') userId: string) {
    return this.professionalsService.findByUserId(userId);
  }
}
