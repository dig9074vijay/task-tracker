"use client";

import { Task } from "@/types/task";

interface TaskListItemProps {
  task: Task;
  isSelected: boolean;
  onSelect: (task: Task) => void;
}

export default function TaskListItem({
  task,
  isSelected,
  onSelect,
}: TaskListItemProps) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div
      onClick={() => onSelect(task)}
      className={`p-4 cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors ${
        isSelected
          ? "bg-blue-50 dark:bg-blue-900/20 md:border-r-2 md:border-blue-500"
          : ""
      }`}
    >
      <h3 className='font-medium text-zinc-900 dark:text-zinc-100 mb-1 truncate'>
        {task.taskTitle}
      </h3>
      {task.taskDescription && (
        <p className='text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 mb-2'>
          {task.taskDescription}
        </p>
      )}
      <div className='flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-500'>
        <span>ID: {task.id}</span>
        {task.targetDate && (
          <span className='text-blue-600 dark:text-blue-400'>
            📅 {formatDate(task.targetDate)}
          </span>
        )}
      </div>
    </div>
  );
}
