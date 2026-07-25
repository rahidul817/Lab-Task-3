import { IsIn } from 'class-validator';

export class UpdateUserDto {
  @IsIn(['active', 'inactive'], {
    message: 'Status must be either active or inactive',
  })
  status: string;
}
