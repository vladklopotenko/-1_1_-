import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt, IsPositive } from 'class-validator';
export class CreateHallDto {
 @ApiProperty({example:'Hall 1'}) @IsString() @IsNotEmpty() name: string;
 @ApiProperty({example:3}) @IsInt() @IsPositive() rows: number;
 @ApiProperty({example:5}) @IsInt() @IsPositive() seatsPerRow: number;
}
