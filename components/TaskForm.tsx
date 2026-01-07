"use client";

import { useState } from "react";
import { CreateTaskRequest } from "@/types/task";

interface TaskFormProps {
  onSubmit: (task: CreateTaskRequest) => Promise<void>;
  onCancel?: () => void;
  initialData?: CreateTaskRequest;
  isEditing?: boolean;
}

export default function TaskForm({
  onSubmit,
  onCancel,
  initialData,
  isEditing = false,
}: TaskFormProps) {
  const [taskTitle, setTaskTitle] = useState(initialData?.taskTitle || "");
  const [taskDescription, setTaskDescription] = useState(
    initialData?.taskDescription || ""
  );
  const [targetDate, setTargetDate] = useState(initialData?.targetDate || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        taskTitle: taskTitle.trim(),
        taskDescription: taskDescription.trim() || undefined,
        targetDate: targetDate || undefined,
      });
      if (!isEditing) {
        setTaskTitle("");
        setTaskDescription("");
        setTargetDate("");
      }
    } catch (error) {
      console.error("Error submitting task:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className='space-y-6'>
      <div className='space-y-4'>
        <div>
          <label
            htmlFor='taskTitle'
            className='block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1'
          >
            Task Title *
          </label>
          <input
            type='text'
            id='taskTitle'
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className='w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-100'
            placeholder='Enter task title'
            required
          />
        </div>

        <div>
          <label
            htmlFor='taskDescription'
            className='block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1'
          >
            Task Description
          </label>
          <textarea
            id='taskDescription'
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            rows={3}
            className='w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-100'
            placeholder='Enter task description (optional)'
          />
        </div>

        <div>
          <label
            htmlFor='targetDate'
            className='block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1'
          >
            Target Date
          </label>
          <input
            type='date'
            id='targetDate'
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className='w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-100'
          />
        </div>

        <div className='flex gap-3 justify-end'>
          {onCancel && (
            <button
              type='button'
              onClick={onCancel}
              className='px-4 py-2 border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors'
            >
              Cancel
            </button>
          )}
          <button
            type='submit'
            disabled={!taskTitle.trim() || isSubmitting}
            className='px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
          >
            {isSubmitting
              ? "Saving..."
              : isEditing
              ? "Update Task"
              : "Create Task"}
          </button>
        </div>
      </div>
    </form>
  );
}
