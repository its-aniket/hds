'use client';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-12 h-12 mb-4">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-slate-600"></div>
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 border-r-blue-600 dark:border-t-blue-400 dark:border-r-blue-400 animate-spin"></div>
      </div>
      <p className="text-gray-600 dark:text-gray-400 font-medium">
        Analyzing patient data...
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
        This may take a few moments
      </p>
    </div>
  );
}
