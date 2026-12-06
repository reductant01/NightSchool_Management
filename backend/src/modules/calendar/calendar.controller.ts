import {
  Controller,
  Logger,
  Get,
  Post,
  Query,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  ParseEnumPipe
} from '@nestjs/common';
import { CalendarService } from './calendar.service';
import { CalendarExchangeService } from './calendar-exchange.service';
import { CalendarCancellationService } from './calendar-cancellation.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { EventQueryDto, EventQueryPeriod } from './dto/event-query.dto';
import { ExchangeClassDto } from './dto/exchange-class.dto';
import { CancelClassDto } from './dto/cancellation-class.dto';

@Controller('calendar')
export class CalendarController {
  private readonly logger = new Logger(CalendarController.name);

  constructor(
    private readonly calendarService: CalendarService,
    private readonly calendarExchangeService: CalendarExchangeService,
    private readonly calendarCancellationService: CalendarCancellationService,
  ) {}

  @Post('events')
  async createEvent(@Body() createEventDto: CreateEventDto) {
    this.logger.log(`Creating new event: ${JSON.stringify(createEventDto)}`);
    return this.calendarService.createEvent(createEventDto);
  }

  @Post('events/bulk')
  async createBulkEvents(@Body() events: CreateEventDto[]) {
    this.logger.log(`Creating ${events.length} events in bulk`);
    return this.calendarService.createBulkEvents(events);
  }

  @Get('events/:id')
  async getEvent(@Param('id', ParseIntPipe) id: number) {
    this.logger.log(`Fetching Event with id: ${id}`);
    return this.calendarService.getSingleEvent(id);
  }

  @Get('events-range')
  async getEventsByDateRange(@Query('period', new ParseEnumPipe(EventQueryPeriod)) period: EventQueryPeriod) {
    const queryDto = new EventQueryDto();
    queryDto.period = period;
    this.logger.log(`Fetching Events with Period: ${queryDto.period}`);
    return this.calendarService.getEventsByPeriod(queryDto);
  }

  @Get('test-range')
  testRange(@Query('period', new ParseEnumPipe(EventQueryPeriod)) period: EventQueryPeriod) {
    return { period };
  }
  
  @Get('events/detail')
  async getSingleEventDetail(@Query('id', ParseIntPipe) id: number) {
    this.logger.log(`Fetching Event in detail for event id: ${id}`);
    return this.calendarService.getEventDetail(id);
  }

  @Put('events/:id')
  async updateEvent(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEventDto: UpdateEventDto,
  ) {
    this.logger.log(`Updating event ${id}: ${JSON.stringify(updateEventDto)}`);
    return this.calendarService.updateEvent(id, updateEventDto);
  }

  @Delete('events/:id')
  async deleteEvent(@Param('id', ParseIntPipe) id: number) {
    this.logger.log(`Deleting event ${id}`);
    await this.calendarService.deleteEvent(id);
    return { message: 'Event deleted successfully' };
  }

  @Post('exchange')
  async exchange(@Body() exchangeDto: ExchangeClassDto) {
    this.logger.log(
      `Exchanging teachers with data: ${JSON.stringify(exchangeDto)}`,
    );
    return this.calendarExchangeService.swapTeachers(exchangeDto);
  }

  @Post('cancel')
  async cancel(@Body() cancelDto: CancelClassDto) {
    this.logger.log(
      `Cancelling class with data: ${JSON.stringify(cancelDto)}`,
    );
    return this.calendarCancellationService.cancelClass(cancelDto);
  }

  //출석 기능 추가해야 함.
  //학생출석은 그냥 누르면 바로
  //교사춠석은 gps정보가 같이 날라와서 야학이랑 거리기반 체크
  //자동으로 하루가 지날때마다 이벤트 업데이트
}