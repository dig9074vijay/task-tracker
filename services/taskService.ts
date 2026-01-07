import { Task, CreateTaskRequest, UpdateTaskRequest } from "@/types/task";

const API_BASE_URL = "/api/v1/tasks";

export class TaskService {
  static async getAllTasks(): Promise<Task[]> {
    const response = await fetch(API_BASE_URL, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error(
        `Failed to fetch tasks: ${response.status} ${response.statusText}`
      );
    }
    return response.json();
  }

  static async createTask(task: CreateTaskRequest): Promise<Task> {
    const response = await fetch(API_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });
    if (!response.ok) {
      throw new Error(
        `Failed to create task: ${response.status} ${response.statusText}`
      );
    }
    return response.json();
  }

  static async updateTask(
    taskId: number,
    updates: UpdateTaskRequest
  ): Promise<Task> {
    const params = new URLSearchParams();
    if (updates.taskTitle) params.append("taskTitle", updates.taskTitle);
    if (updates.taskDescription)
      params.append("taskDescription", updates.taskDescription);
    if (updates.targetDate) params.append("targetDate", updates.targetDate);

    const response = await fetch(
      `${API_BASE_URL}/${taskId}?${params.toString()}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    if (!response.ok) {
      throw new Error(
        `Failed to update task: ${response.status} ${response.statusText}`
      );
    }
    return response.json();
  }

  static async deleteTask(taskId: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/${taskId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error(
        `Failed to delete task: ${response.status} ${response.statusText}`
      );
    }
  }
}

// Export individual functions for easier use
export const taskService = {
  getAllTasks: () => TaskService.getAllTasks(),
  createTask: (task: CreateTaskRequest) => TaskService.createTask(task),
  updateTask: (taskId: number, updates: UpdateTaskRequest) =>
    TaskService.updateTask(taskId, updates),
  deleteTask: (taskId: number) => TaskService.deleteTask(taskId),
};
