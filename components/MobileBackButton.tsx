"use client";

interface MobileBackButtonProps {
  onBack: () => void;
}

export default function MobileBackButton({ onBack }: MobileBackButtonProps) {
  return (
    <div className='p-4 border-b border-zinc-200 dark:border-zinc-700 md:hidden'>
      <button
        onClick={onBack}
        className='flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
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
            d='M15 19l-7-7 7-7'
          />
        </svg>
        Back to Tasks
      </button>
    </div>
  );
}
