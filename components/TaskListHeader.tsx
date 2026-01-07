"use client";

interface TaskListHeaderProps {
  onNewTask: () => void;
  onRefresh: () => void;
}

export default function TaskListHeader({
  onNewTask,
  onRefresh,
}: TaskListHeaderProps) {
  return (
    <div className='p-4 border-b border-zinc-200 dark:border-zinc-700'>
      <div className='flex items-center justify-between mb-3'>
        <h1 className='text-lg font-semibold text-zinc-900 dark:text-zinc-100'>
          Tasks
        </h1>
        <button
          onClick={onRefresh}
          className='p-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded transition-colors'
          title='Refresh tasks'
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
        </button>
      </div>
      <button
        onClick={onNewTask}
        className='w-full flex items-center justify-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors'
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
            d='M12 4v16m8-8H4'
          />
        </svg>
        New Task
      </button>
    </div>
  );
}
