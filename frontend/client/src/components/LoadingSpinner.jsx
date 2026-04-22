import { Loader2 } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex justify-center items-center">
      <div className="text-center">
        <Loader2 className="animate-spin h-12 w-12 text-blue-600 dark:text-blue-400 mx-auto" />
        <p className="mt-4 text-gray-600 dark:text-gray-400 font-medium">Chargement...</p>
      </div>
    </div>
  );
}