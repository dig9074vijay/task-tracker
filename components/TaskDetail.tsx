"use client";

import { Task, CreateTaskRequest, UpdateTaskRequest } from "@/types/task";
import TaskForm from "./TaskForm";
import MobileBackButton from "./MobileBackButton";
import EmptyState from "./EmptyState";

interface TaskDetailProps {
  selectedTask: Task | null;
  isCreating: boolean;
  showMobileDetail: boolean;
  onCreateTask: (taskData: CreateTaskRequest) => Promise<void>;
  onUpdateTask: (taskId: number, updates: UpdateTaskRequest) => Promise<void>;
  onDeleteTask: (taskId: number) => Promise<void>;
  onBackToList: () => void;
  onNewTask: () => void;
}

export default function TaskDetail({
  selectedTask,
  isCreating,
  showMobileDetail,
  onCreateTask,
  onUpdateTask,
  onDeleteTask,
  onBackToList,
  onNewTask,
}: TaskDetailProps) {
  return (
    <div
      className={`flex-1 bg-white dark:bg-zinc-900 flex flex-col ${
        !showMobileDetail ? "hidden md:flex" : "flex"
      }`}
    >
      {isCreating ? (
        <div className='flex-1 flex flex-col'>
          <MobileBackButton onBack={onBackToList} />
          <div className='p-4 md:p-6'>
            <h2 className='text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4'>
              Create New Task
            </h2>
            <TaskForm onSubmit={onCreateTask} onCancel={onBackToList} />
          </div>
        </div>
      ) : selectedTask ? (
        <div className='flex-1 flex flex-col'>
          <MobileBackButton onBack={onBackToList} />
          <div className='p-4 md:p-6 border-b border-zinc-200 dark:border-zinc-700'>
            <div className='flex items-center justify-between mb-4'>
              <h2 className='text-xl font-semibold text-zinc-900 dark:text-zinc-100'>
                Edit Task
              </h2>
              <button
                onClick={async () => {
                  if (confirm("Are you sure you want to delete this task?")) {
                    await onDeleteTask(selectedTask.id);
                  }
                }}
                className='p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors'
                title='Delete task'
              >
                <svg
                  className='w-5 h-5'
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
          <div className='p-4 md:p-6'>
            <TaskForm
              key={selectedTask.id}
              initialData={{
                taskTitle: selectedTask.taskTitle,
                taskDescription: selectedTask.taskDescription,
                targetDate: selectedTask.targetDate,
              }}
              onSubmit={(updates) => onUpdateTask(selectedTask.id, updates)}
              isEditing={true}
            />
          </div>
        </div>
      ) : (
        <EmptyState onNewTask={onNewTask} />
      )}
    </div>
  );
}
