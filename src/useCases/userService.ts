import { User } from '@prisma/client';
import { CreateUserDTO, UpdateUserDTO } from '../dtos/userDTO';
import { IUserRepository } from '../repositories';
import { AppError } from '../errors/AppError';

export class UserService {
  constructor(private readonly userRepository: IUserRepository) {}

  async createUser(data: CreateUserDTO): Promise<User> {
    const exists = await this.userRepository.findByEmail(data.email);
    if (exists) {
      throw new AppError('Email já está em uso', 409);
    }
    return this.userRepository.create(data);
  }

  async listUsers(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async getUserById(id: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }
    return user;
  }

  async updateUser(id: string, data: UpdateUserDTO): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }

    if (data.email && data.email !== user.email) {
      const emailTaken = await this.userRepository.findByEmail(data.email);
      if (emailTaken) {
        throw new AppError('Email já está em uso', 409);
      }
    }

    return this.userRepository.update(id, data);
  }

  async deleteUser(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }
    await this.userRepository.delete(id);
  }
}
