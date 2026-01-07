"use client";

import { useState, useEffect } from "react";
import { Task, CreateTaskRequest, UpdateTaskRequest } from "@/types/task";
import { TaskService } from "@/services/taskService";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = async () => {
    try {
      setError(null);
      const fetchedTasks = await TaskService.getAllTasks();
      setTasks(fetchedTasks);
    } catch (err) {
      setError(
        "Failed to load tasks. Make sure the backend is running on localhost:8080"
      );
      console.error("Error loading tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData: CreateTaskRequest) => {
    try {
      const newTask = await TaskService.createTask(taskData);
      setTasks((prev) => [newTask, ...prev]);
      setError(null);
    } catch (err) {
      setError("Failed to create task");
      throw err;
    }
  };

  const handleUpdateTask = async (
    taskId: number,
    updates: UpdateTaskRequest
  ) => {
    try {
      const updatedTask = await TaskService.updateTask(taskId, updates);
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? updatedTask : task))
      );
      setError(null);
    } catch (err) {
      setError("Failed to update task");
      throw err;
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      await TaskService.deleteTask(taskId);
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
      setError(null);
    } catch (err) {
      setError("Failed to delete task");
      throw err;
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  if (loading) {
    return (
      <div className='flex justify-center items-center py-12'>
        <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600'></div>
        <span className='ml-3 text-zinc-600 dark:text-zinc-400'>
          Loading tasks...
        </span>
      </div>
    );
  }

  return (
    <div className='max-w-4xl mx-auto'>
      <TaskForm onSubmit={handleCreateTask} />

      {error && (
        <div className='bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded mb-6'>
          <div className='flex items-center'>
            <svg
              className='w-5 h-5 mr-2'
              fill='currentColor'
              viewBox='0 0 20 20'
            >
              <path
                fillRule='evenodd'
                d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z'
                clipRule='evenodd'
              />
            </svg>
            {error}
            <button
              onClick={loadTasks}
              className='ml-auto text-sm underline hover:no-underline'
            >
              Retry
            </button>
          </div>
        </div>
      )}

      <div className='mb-6'>
        <div className='flex items-center justify-between mb-4'>
          <h2 className='text-xl font-semibold text-zinc-900 dark:text-zinc-100'>
            Tasks ({tasks.length})
          </h2>
          <button
            onClick={loadTasks}
            className='flex items-center gap-2 px-3 py-1 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors'
          >
            <svg
              className='w-4 h-4'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
              />
            </svg>
            Refresh
          </button>
        </div>

        {tasks.length === 0 ? (
          <div className='text-center py-12'>
            <div className='w-16 h-16 mx-auto mb-4 text-zinc-300 dark:text-zinc-600'>
              <svg fill='currentColor' viewBox='0 0 24 24'>
                <path d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
              </svg>
            </div>
            <h3 className='text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2'>
              No tasks yet
            </h3>
            <p className='text-zinc-600 dark:text-zinc-400'>
              Create your first task using the form above.
            </p>
          </div>
        ) : (
          <div className='space-y-4'>
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onUpdate={handleUpdateTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
