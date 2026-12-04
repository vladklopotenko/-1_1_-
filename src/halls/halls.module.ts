import { Module, forwardRef } from '@nestjs/common';
import { ShowingsModule } from '../showings/showings.module';
import { HallsService } from './halls.service';
import { HallsController } from './halls.controller';
@Module({imports:[forwardRef(()=>ShowingsModule)],controllers:[HallsController],providers:[HallsService],exports:[HallsService]})
export class HallsModule {}
