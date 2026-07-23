import { AlertCircle, X } from 'lucide-react';

export default function TakeDateExpiredModal({ onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[80] animate-fadeIn">
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-md border border-gray-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="take-date-expired-title"
      >
        <div className="px-5 py-4 border-b border-gray-100 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2 min-w-0">
            <AlertCircle size={20} className="text-amber-500 shrink-0 mt-0.5" />
            <h3 id="take-date-expired-title" className="text-base font-semibold text-gray-900">
              提示
            </h3>
          </div>
          <button type="button" onClick={onConfirm} className="text-gray-400 hover:text-gray-600 shrink-0">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
          已超過 17:00，請重新選擇取件日期
        </div>

        <div className="px-5 py-4 bg-gray-50 flex justify-end border-t border-gray-100 rounded-b-lg">
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-[#1890ff] hover:bg-blue-600 rounded"
          >
            確定
          </button>
        </div>
      </div>
    </div>
  );
}
