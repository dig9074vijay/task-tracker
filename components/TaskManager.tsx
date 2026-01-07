"use client";

import { useState, useEffect } from "react";
import { Task, CreateTaskRequest, UpdateTaskRequest } from "@/types/task";
import { TaskService } from "@/services/taskService";
import TaskSidebar from "./TaskSidebar";
import TaskDetail from "./TaskDetail";

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [showMobileDetail, setShowMobileDetail] = useState(false);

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
      setSelectedTask(newTask);
      setIsCreating(false);
      setShowMobileDetail(false); // Go back to list on mobile after creating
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
      setSelectedTask(updatedTask);
      setShowMobileDetail(false); // Go back to list on mobile after updating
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
      if (selectedTask?.id === taskId) {
        setSelectedTask(null);
        setShowMobileDetail(false); // Go back to list on mobile after deleting
      }
      setError(null);
    } catch (err) {
      setError("Failed to delete task");
      throw err;
    }
  };

  const handleTaskSelect = (task: Task) => {
    setSelectedTask(task);
    setIsCreating(false);
    setShowMobileDetail(true); // Show detail view on mobile
  };

  const handleNewTask = () => {
    setIsCreating(true);
    setSelectedTask(null);
    setShowMobileDetail(true); // Show detail view on mobile
  };

  const handleBackToList = () => {
    setShowMobileDetail(false);
    setIsCreating(false);
    setSelectedTask(null);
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
    <div className='flex h-screen bg-zinc-100 dark:bg-zinc-900'>
      <TaskSidebar
        tasks={tasks}
        selectedTask={selectedTask}
        error={error}
        showMobileDetail={showMobileDetail}
        onTaskSelect={handleTaskSelect}
        onNewTask={handleNewTask}
        onRefresh={loadTasks}
      />

      <TaskDetail
        selectedTask={selectedTask}
        isCreating={isCreating}
        showMobileDetail={showMobileDetail}
        onCreateTask={handleCreateTask}
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
        onBackToList={handleBackToList}
        onNewTask={handleNewTask}
      />
    </div>
  );
}
