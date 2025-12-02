import { X, AlertCircle } from 'lucide-react';

export default function ErrorMessage({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
      <AlertCircle className="text-error flex-shrink-0 mt-0.5" size={20} />
      <div className="flex-1">
        <p className="text-error font-medium">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-error hover:text-red-700 transition flex-shrink-0"
        >
          <X size={20} />
        </button>
      )}
    </div>
  );
}
