import { Module, forwardRef } from '@nestjs/common';
import { FilmsModule } from '../films/films.module';
import { HallsModule } from '../halls/halls.module';
import { ShowingsService } from './showings.service';
import { ShowingsController } from './showings.controller';
import { BookingsController } from './bookings.controller';
@Module({imports:[forwardRef(()=>FilmsModule),forwardRef(()=>HallsModule)],controllers:[ShowingsController,BookingsController],providers:[ShowingsService],exports:[ShowingsService]})
export class ShowingsModule {}
