"use client";

import { Task } from "@/types/task";
import TaskListHeader from "./TaskListHeader";
import TaskListItem from "./TaskListItem";
import EmptyTaskList from "./EmptyTaskList";
import ErrorDisplay from "./ErrorDisplay";

interface TaskSidebarProps {
  tasks: Task[];
  selectedTask: Task | null;
  error: string | null;
  showMobileDetail: boolean;
  onTaskSelect: (task: Task) => void;
  onNewTask: () => void;
  onRefresh: () => void;
}

export default function TaskSidebar({
  tasks,
  selectedTask,
  error,
  showMobileDetail,
  onTaskSelect,
  onNewTask,
  onRefresh,
}: TaskSidebarProps) {
  return (
    <div
      className={`w-full md:w-80 bg-zinc-50 dark:bg-zinc-800 border-r border-zinc-200 dark:border-zinc-700 flex flex-col ${
        showMobileDetail ? "hidden md:flex" : "flex"
      }`}
    >
      <TaskListHeader onNewTask={onNewTask} onRefresh={onRefresh} />

      {error && <ErrorDisplay error={error} />}

      <div className='flex-1 overflow-y-auto'>
        {tasks.length === 0 ? (
          <EmptyTaskList onNewTask={onNewTask} />
        ) : (
          <div className='divide-y divide-zinc-200 dark:divide-zinc-700'>
            {tasks.map((task) => (
              <TaskListItem
                key={task.id}
                task={task}
                isSelected={selectedTask?.id === task.id}
                onSelect={onTaskSelect}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
