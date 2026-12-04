import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsInt, IsPositive, IsNotEmpty, ValidateIf } from 'class-validator';
export class CreateFilmDto {
 @ApiProperty({example:'Interstellar'}) @IsString() @IsNotEmpty() title: string;
 @ApiProperty({example:169}) @IsInt() @IsPositive() durationMinutes: number;
 @ApiProperty({example:2014}) @IsInt() releaseYear: number;
}
export class UpdateFilmDto {
 @ApiPropertyOptional() @ValidateIf((_,v)=>v!==undefined) @IsString() @IsNotEmpty() title?: string;
 @ApiPropertyOptional() @ValidateIf((_,v)=>v!==undefined) @IsInt() @IsPositive() durationMinutes?: number;
 @ApiPropertyOptional() @ValidateIf((_,v)=>v!==undefined) @IsInt() releaseYear?: number;
}
