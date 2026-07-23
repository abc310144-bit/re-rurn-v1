import { AlertCircle, X } from 'lucide-react';

export default function DispatchLockConfirmModal({ onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[80] animate-fadeIn">
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-md border border-gray-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dispatch-lock-confirm-title"
      >
        <div className="px-5 py-4 border-b border-gray-100 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2 min-w-0">
            <AlertCircle size={20} className="text-amber-500 shrink-0 mt-0.5" />
            <h3 id="dispatch-lock-confirm-title" className="text-base font-semibold text-gray-900">
              注意：訂單成立後將無法修改
            </h3>
          </div>
          <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-600 shrink-0">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
          目前已超過物流每日 16:30 的調度修改時間。此訂單一旦送出成立，將立刻進入鎖單狀態，無法進行編輯派車或取消。請確認是否仍要安排明日取件？
        </div>

        <div className="px-5 py-4 bg-gray-50 flex justify-end gap-3 border-t border-gray-100 rounded-b-lg">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded hover:bg-gray-50"
          >
            取消
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-[#1890ff] hover:bg-blue-600 rounded"
          >
            確認送出
          </button>
        </div>
      </div>
    </div>
  );
}
