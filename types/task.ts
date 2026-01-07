export interface Task {
  id: number;
  taskTitle: string;
  taskDescription: string;
  targetDate?: string;
  daysLeft?: number;
}

export interface CreateTaskRequest {
  taskTitle: string;
  taskDescription?: string;
  targetDate?: string;
}

export interface UpdateTaskRequest {
  taskTitle?: string;
  taskDescription?: string;
  targetDate?: string;
}
