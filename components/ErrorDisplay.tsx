"use client";

interface ErrorDisplayProps {
  error: string;
}

export default function ErrorDisplay({ error }: ErrorDisplayProps) {
  return (
    <div className='p-4 border-b border-zinc-200 dark:border-zinc-700'>
      <div className='bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-3 py-2 rounded text-sm'>
        {error}
      </div>
    </div>
  );
}
