"use client";

import { useState } from "react";
import { Task, UpdateTaskRequest } from "@/types/task";

interface TaskItemProps {
  task: Task;
  onUpdate: (taskId: number, updates: UpdateTaskRequest) => Promise<void>;
  onDelete: (taskId: number) => Promise<void>;
}

export default function TaskItem({ task, onUpdate, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [editTitle, setEditTitle] = useState(task.taskTitle);
  const [editDescription, setEditDescription] = useState(task.taskDescription);
  const [editTargetDate, setEditTargetDate] = useState(task.targetDate || "");

  const handleUpdate = async () => {
    if (!editTitle.trim()) return;

    try {
      await onUpdate(task.id, {
        taskTitle: editTitle.trim(),
        taskDescription: editDescription.trim() || undefined,
        targetDate: editTargetDate || undefined,
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this task?")) return;

    setIsDeleting(true);
    try {
      await onDelete(task.id);
    } catch (error) {
      console.error("Error deleting task:", error);
      setIsDeleting(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.taskTitle);
    setEditDescription(task.taskDescription);
    setEditTargetDate(task.targetDate || "");
    setIsEditing(false);
  };

  return (
    <div
      className='bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 p-4 transition-opacity duration-200'
      style={{ opacity: isDeleting ? 0.5 : 1 }}
    >
      {isEditing ? (
        <div className='space-y-3'>
          <input
            type='text'
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className='w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-100'
            placeholder='Task title'
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            rows={2}
            className='w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-100'
            placeholder='Task description'
          />
          <input
            type='date'
            value={editTargetDate}
            onChange={(e) => setEditTargetDate(e.target.value)}
            className='w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-100'
            placeholder='Target date'
          />
          <div className='flex gap-2 justify-end'>
            <button
              onClick={handleCancel}
              className='px-3 py-1 text-sm border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 rounded hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors'
            >
              Cancel
            </button>
            <button
              onClick={handleUpdate}
              disabled={!editTitle.trim()}
              className='px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
            >
              Save
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className='flex items-start justify-between gap-4'>
            <div className='flex-1'>
              <h3 className='font-medium text-zinc-900 dark:text-zinc-100 mb-1'>
                {task.taskTitle}
              </h3>
              {task.taskDescription && (
                <p className='text-zinc-600 dark:text-zinc-400 text-sm'>
                  {task.taskDescription}
                </p>
              )}
              {task.targetDate && (
                <p className='text-sm text-blue-600 dark:text-blue-400 mt-1'>
                  📅 Due: {new Date(task.targetDate).toLocaleDateString()}
                </p>
              )}
              <p className='text-xs text-zinc-500 dark:text-zinc-500 mt-2'>
                ID: {task.id}
              </p>
            </div>

            <div className='flex gap-2 flex-shrink-0'>
              <button
                onClick={() => setIsEditing(true)}
                disabled={isDeleting}
                className='p-2 text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors disabled:opacity-50'
                title='Edit task'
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
                    d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
                  />
                </svg>
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className='p-2 text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors disabled:opacity-50'
                title='Delete task'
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
                    d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
