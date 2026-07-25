import {
  IsString,
  MaxLength,
  IsInt,
  Min,
  IsOptional,
  IsIn,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MaxLength(100)
  fullName: string;

  @IsInt()
  @Min(0)
  age: number;

  @IsOptional()
  @IsIn(['active', 'inactive'])
  status?: string;
}
