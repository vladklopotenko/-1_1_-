import { Module, forwardRef } from '@nestjs/common';
import { ShowingsModule } from '../showings/showings.module';
import { FilmsService } from './films.service';
import { FilmsController } from './films.controller';
@Module({imports:[forwardRef(()=>ShowingsModule)],controllers:[FilmsController],providers:[FilmsService],exports:[FilmsService]})
export class FilmsModule {}
