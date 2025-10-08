import { PrismaTaskRepository, PrismaUserRepository } from './repositories';
import { TaskService, UserService } from './useCases';

const userRepository = new PrismaUserRepository();
const taskRepository = new PrismaTaskRepository();

export const userService = new UserService(userRepository);
export const taskService = new TaskService(taskRepository, userRepository);
