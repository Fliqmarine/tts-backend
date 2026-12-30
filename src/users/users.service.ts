import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UniqueConstraintError } from 'sequelize';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcryptjs';

import { User } from './models/user.model';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {}

  async create(dto: CreateUserDto) {
    try {
        const password = await bcrypt.hash(dto.password, 10);
        return await this.userModel.create({ ...dto, password });
    } catch (error) {
      this.handleError(error);
    }
  }

  findAll() {
    return this.userModel.findAll();
  }

  async findOne(id: number) {
    const user = await this.userModel.findByPk(id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  async update(id: number, dto: UpdateUserDto) {
    const user = await this.findOne(id);
    try {
        const data = { ...dto };
        if (data.password) data.password = await bcrypt.hash(data.password, 10);
        return await user.update(data);
    } catch (error) {
      this.handleError(error);
    }
  }

  async remove(id: number) {
    const user = await this.findOne(id);
    await user.destroy();
  }

  private handleError(error: unknown): never {
    if (error instanceof UniqueConstraintError) {
      throw new ConflictException('Email already exists');
    }
    throw error;
  }
}