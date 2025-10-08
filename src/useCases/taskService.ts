import { Task } from '@prisma/client';
import { CreateTaskDTO, UpdateTaskDTO } from '../dtos/taskDTO';
import { ITaskRepository, TaskWithUser, IUserRepository } from '../repositories';
import { AppError } from '../errors/AppError';

export class TaskService {
  constructor(
    private readonly taskRepository: ITaskRepository,
    private readonly userRepository: IUserRepository
  ) {}

  async createTask(data: CreateTaskDTO): Promise<Task> {
    const user = await this.userRepository.findById(data.userId);
    if (!user) {
      throw new AppError('Usuário associado não encontrado', 404);
    }

    return this.taskRepository.create({ ...data, status: data.status ?? 'pending' });
  }

  async listTasks(): Promise<TaskWithUser[]> {
    return this.taskRepository.findAll();
  }

  async getTaskById(id: string): Promise<TaskWithUser> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new AppError('Tarefa não encontrada', 404);
    }
    return task;
  }

  async updateTask(id: string, data: UpdateTaskDTO): Promise<Task> {
    await this.ensureTaskExists(id);
    return this.taskRepository.update(id, data);
  }

  async deleteTask(id: string): Promise<void> {
    await this.ensureTaskExists(id);
    await this.taskRepository.delete(id);
  }

  private async ensureTaskExists(id: string): Promise<void> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new AppError('Tarefa não encontrada', 404);
    }
  }
}
