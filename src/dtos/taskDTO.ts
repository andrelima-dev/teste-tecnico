export interface CreateTaskDTO {
  title: string;
  description?: string;
  status?: 'pending' | 'done';
  userId: string;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string | null;
  status?: 'pending' | 'done';
}
