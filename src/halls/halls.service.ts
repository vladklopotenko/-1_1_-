import { Injectable, Inject, forwardRef, NotFoundException, ConflictException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ShowingsService } from '../showings/showings.service';
import { Hall } from './hall.entity';
import { CreateHallDto } from './dto/hall.dto';
@Injectable()
export class HallsService {
 private readonly items: Hall[]=[];
 constructor(@Inject(forwardRef(()=>ShowingsService)) private readonly showings: ShowingsService) {}
 create(dto:CreateHallDto) { if(this.items.some(x=>x.name===dto.name)) throw new ConflictException('Hall name already exists'); const item={...dto,id:randomUUID()}; this.items.push(item); return item; }
 findAll() { return this.items.slice(); }
 exists(id:string) { return this.items.some(x=>x.id===id); }
 findOne(id:string) { const item=this.items.find(x=>x.id===id); if(!item) throw new NotFoundException('Hall not found'); return item; }
 seats(id:string) { const h=this.findOne(id); const seats: {row:number;seat:number}[]=[]; for(let row=1;row<=h.rows;row++) for(let seat=1;seat<=h.seatsPerRow;seat++) seats.push({row,seat}); return seats; }
 details(id:string) { return {...this.findOne(id),seats:this.seats(id)}; }
 remove(id:string) { this.findOne(id); if(this.showings.referencesHall(id)) throw new ConflictException('Hall has showings'); this.items.splice(this.items.findIndex(x=>x.id===id),1); }
}
