"use client";

interface EmptyTaskListProps {
  onNewTask: () => void;
}

export default function EmptyTaskList({ onNewTask }: EmptyTaskListProps) {
  return (
    <div className='p-4 text-center text-zinc-500 dark:text-zinc-400'>
      <div className='w-12 h-12 mx-auto mb-3 text-zinc-300 dark:text-zinc-600'>
        <svg fill='currentColor' viewBox='0 0 24 24'>
          <path d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
        </svg>
      </div>
      <p className='text-sm'>No tasks yet</p>
      <p className='text-xs mt-1'>Click "New Task" to get started</p>
    </div>
  );
}
