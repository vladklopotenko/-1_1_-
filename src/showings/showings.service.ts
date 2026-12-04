import { Injectable, Inject, forwardRef, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { FilmsService } from '../films/films.service';
import { HallsService } from '../halls/halls.service';
import { Showing } from './showing.entity';
import { Booking } from './booking.entity';
import { CreateShowingDto, ShowingQueryDto } from './dto/showing.dto';
import { CreateBookingDto } from './dto/booking.dto';
@Injectable()
export class ShowingsService {
 private readonly showings: Showing[]=[];
 private readonly bookings: Booking[]=[];
 constructor(@Inject(forwardRef(()=>FilmsService)) private readonly films:FilmsService, @Inject(forwardRef(()=>HallsService)) private readonly halls:HallsService) {}
 referencesFilm(id:string) { return this.showings.some(s=>s.filmId===id); }
 referencesHall(id:string) { return this.showings.some(s=>s.hallId===id); }
 create(dto:CreateShowingDto) {
  if(!this.films.exists(dto.filmId)) throw new BadRequestException('filmId: film not found');
  if(!this.halls.exists(dto.hallId)) throw new BadRequestException('hallId: hall not found');
  const time=Date.parse(dto.startsAt);
  if(!Number.isFinite(time)||time<Date.now()) throw new BadRequestException('startsAt must be a valid future date');
  const item={...dto,id:randomUUID()}; this.showings.push(item); return item;
 }
 private findOne(id:string) { const item=this.showings.find(s=>s.id===id); if(!item) throw new NotFoundException('Showing not found'); return item; }
 private view(s:Showing) { const {filmId,hallId,...rest}=s; return {...rest,filmTitle:this.films.findOne(filmId).title,hallName:this.halls.findOne(hallId).name}; }
 findAll(q:ShowingQueryDto) { return this.showings.filter(s=>(q.filmId===undefined||s.filmId===q.filmId)&&(q.date===undefined||new Date(s.startsAt).toISOString().slice(0,10)===q.date)).sort((a,b)=>Date.parse(a.startsAt)-Date.parse(b.startsAt)||a.id.localeCompare(b.id)).map(s=>this.view(s)); }
 details(id:string) { return this.view(this.findOne(id)); }
 private occupied(id:string) { return new Set(this.bookings.filter(b=>b.showingId===id).flatMap(b=>b.seats.map(s=>`${s.row}:${s.seat}`))); }
 seats(id:string) { const s=this.findOne(id); const occupied=this.occupied(id); return this.halls.seats(s.hallId).map(x=>({...x,isBooked:occupied.has(`${x.row}:${x.seat}`)})); }
 createBooking(id:string,dto:CreateBookingDto) {
  const showing=this.findOne(id); const hall=this.halls.findOne(showing.hallId);
  for(const s of dto.seats) if(s.row>hall.rows||s.seat>hall.seatsPerRow) throw new BadRequestException(`Seat ${s.row}:${s.seat} is outside hall`);
  const occupied=this.occupied(id);
  if(dto.seats.some(s=>occupied.has(`${s.row}:${s.seat}`))) throw new ConflictException('At least one seat is already booked');
  const booking={id:randomUUID(),showingId:id,seats:dto.seats.map(s=>({row:s.row,seat:s.seat})),totalPrice:showing.price*dto.seats.length};
  this.bookings.push(booking); return booking;
 }
 allBookings() { return this.bookings.slice(); }
 showingBookings(id:string) { this.findOne(id); return this.bookings.filter(b=>b.showingId===id); }
 cancelBooking(id:string) { const index=this.bookings.findIndex(b=>b.id===id); if(index===-1) throw new NotFoundException('Booking not found'); this.bookings.splice(index,1); }
}
