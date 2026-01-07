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
        <div>
          {task.daysLeft !== undefined && (
            <span
              className={`px-2 py-1 text-xs rounded ${
                task.daysLeft < 0
                  ? "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
                  : task.daysLeft <= 3
                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                  : "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
              }`}
            >
              {task.daysLeft < 0
                ? `${Math.abs(task.daysLeft)}d overdue`
                : `${task.daysLeft}d left`}
            </span>
          )}
        </div>
        <div>
          {task.targetDate && (
            <span className='text-blue-600 dark:text-blue-400'>
              📅 {formatDate(task.targetDate)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
