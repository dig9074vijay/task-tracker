"use client";

interface EmptyStateProps {
  onNewTask: () => void;
}

export default function EmptyState({ onNewTask }: EmptyStateProps) {
  return (
    <div className='flex-1 flex items-center justify-center text-center'>
      <div className='max-w-sm mx-auto'>
        <div className='w-16 h-16 mx-auto mb-4 text-zinc-300 dark:text-zinc-600'>
          <svg fill='currentColor' viewBox='0 0 24 24'>
            <path d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
          </svg>
        </div>
        <h3 className='text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2'>
          Select a task to edit
        </h3>
        <p className='text-zinc-600 dark:text-zinc-400 mb-4'>
          Choose a task from the list or create a new one to get started.
        </p>
        <button
          onClick={onNewTask}
          className='inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors'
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
          Create New Task
        </button>
      </div>
    </div>
  );
}
