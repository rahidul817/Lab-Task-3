import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';

import { UserEntity } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const user = this.userRepository.create(createUserDto);
    return await this.userRepository.save(user);
  }

  async updateStatus(id: number, status: string) {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) {
      return { message: 'User not found' };
    }

    user.status = status;
    return await this.userRepository.save(user);
  }

  async findInactive() {
    return await this.userRepository.find({
      where: {
        status: 'inactive',
      },
    });
  }

  async findOlderThan40() {
    return await this.userRepository.find({
      where: {
        age: MoreThan(40),
      },
    });
  }
}
