import { Task } from '@prisma/client';
import prisma from '../prisma/client';
import { CreateTaskDTO, UpdateTaskDTO } from '../dtos/taskDTO';

export type TaskWithUser = Task & {
  user: {
    id: string;
    name: string;
    email: string;
  };
};

export interface ITaskRepository {
  create(data: CreateTaskDTO): Promise<Task>;
  findAll(): Promise<TaskWithUser[]>;
  findById(id: string): Promise<TaskWithUser | null>;
  update(id: string, data: UpdateTaskDTO): Promise<Task>;
  delete(id: string): Promise<void>;
}

export class PrismaTaskRepository implements ITaskRepository {
  async create(data: CreateTaskDTO): Promise<Task> {
    return prisma.task.create({ data });
  }

  async findAll(): Promise<TaskWithUser[]> {
    return prisma.task.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findById(id: string): Promise<TaskWithUser | null> {
    return prisma.task.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async update(id: string, data: UpdateTaskDTO): Promise<Task> {
    return prisma.task.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await prisma.task.delete({ where: { id } });
  }
}
