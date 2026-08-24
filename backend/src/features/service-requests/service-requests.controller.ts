import { Controller, Get, Post, Body, Param, Put } from '@nestjs/common';
import { ServiceRequestsService } from './service-requests.service';

@Controller('service-requests')
export class ServiceRequestsController {
  constructor(private serviceRequestsService: ServiceRequestsService) {}

  @Get()
  getAllRequests() {
    return this.serviceRequestsService.findAll();
  }

  @Get(':id')
  getRequestById(@Param('id') id: string) {
    return this.serviceRequestsService.findById(id);
  }

  @Get('customer/:customerId')
  getRequestsByCustomer(@Param('customerId') customerId: string) {
    return this.serviceRequestsService.findByCustomer(customerId);
  }

  @Post()
  createRequest(@Body() createRequestDto: any) {
    return this.serviceRequestsService.create(createRequestDto);
  }

  @Put(':id/send')
  sendRequestToProfessionals(@Param('id') id: string, @Body() data: { professionalIds: string[] }) {
    return this.serviceRequestsService.sendToProfessionals(id, data.professionalIds);
  }

  @Put(':id/accept')
  acceptRequest(@Param('id') id: string, @Body() data: { professionalId: string }) {
    return this.serviceRequestsService.acceptRequest(id, data.professionalId);
  }

  @Put(':id/reject')
  rejectRequest(@Param('id') id: string) {
    return this.serviceRequestsService.rejectRequest(id);
  }

  @Put(':id/confirm')
  confirmRequest(@Param('id') id: string) {
    return this.serviceRequestsService.confirmRequest(id);
  }
}
