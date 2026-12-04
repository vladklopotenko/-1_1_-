import { Injectable, Inject, forwardRef, NotFoundException, ConflictException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ShowingsService } from '../showings/showings.service';
import { Film } from './film.entity';
import { CreateFilmDto, UpdateFilmDto } from './dto/film.dto';
@Injectable()
export class FilmsService {
 private readonly items: Film[]=[];
 constructor(@Inject(forwardRef(()=>ShowingsService)) private readonly showings: ShowingsService) {}
 create(dto:CreateFilmDto) {  const item={...dto,id:randomUUID()}; this.items.push(item); return item; }
 findAll() { return this.items.slice(); }
 exists(id:string) { return this.items.some(x=>x.id===id); }
 findOne(id:string) { const item=this.items.find(x=>x.id===id); if(!item) throw new NotFoundException('Film not found'); return item; }
 update(id:string,dto:UpdateFilmDto) { const item=this.findOne(id); Object.assign(item,dto); return item; }
 remove(id:string) { this.findOne(id); if(this.showings.referencesFilm(id)) throw new ConflictException('Film has showings'); this.items.splice(this.items.findIndex(x=>x.id===id),1); }
}
