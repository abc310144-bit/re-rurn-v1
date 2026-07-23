import { useEffect, useState } from 'react';
import { X, Truck } from 'lucide-react';
import DispatchSettingsForm from './DispatchSettingsForm';
import DispatchLockConfirmModal from './DispatchLockConfirmModal';
import TakeDateExpiredModal from './TakeDateExpiredModal';
import { needsLockConfirmBeforeSubmit } from '../dispatchEditRules';
import { needsTakeDateReselectAfterCutoff } from '../takeDateRules';
import { normalizeDispatchSettings } from '../dispatchDefaults';
import { validateDispatchSettings } from '../returnFormValidation';

export default function DispatchModal({ record, initialDispatchSettings, onClose, onConfirm }) {
  const [dispatchSettings, setDispatchSettings] = useState(() => normalizeDispatchSettings(initialDispatchSettings));
  const [formErrors, setFormErrors] = useState({});
  const [showLockConfirm, setShowLockConfirm] = useState(false);
  const [showTakeDateExpired, setShowTakeDateExpired] = useState(false);

  useEffect(() => {
    setDispatchSettings(normalizeDispatchSettings(initialDispatchSettings));
    setFormErrors({});
    setShowLockConfirm(false);
    setShowTakeDateExpired(false);
  }, [initialDispatchSettings, record?.id]);

  const clearFieldError = (...keys) => {
    setFormErrors((prev) => {
      const next = { ...prev };
      let changed = false;
      keys.forEach((key) => {
        if (next[key]) {
          delete next[key];
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  };

  const fieldBorderClass = (key) => (formErrors[key] ? 'border-red-500 bg-red-50/20' : 'border-gray-300');

  const submitDispatch = () => {
    onConfirm?.(dispatchSettings);
  };

  const handleTakeDateExpiredConfirm = () => {
    setShowTakeDateExpired(false);
    setDispatchSettings((prev) => ({
      ...prev,
      Order: {
        ...(prev.Order || {}),
        TakeDate: '',
      },
    }));
    setFormErrors((prev) => ({ ...prev, takeDate: true }));
  };

  const handleConfirm = () => {
    if (needsTakeDateReselectAfterCutoff(dispatchSettings)) {
      setShowTakeDateExpired(true);
      return;
    }

    const { isValid, errors } = validateDispatchSettings(dispatchSettings);
    if (!isValid) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});

    if (needsLockConfirmBeforeSubmit(dispatchSettings)) {
      setShowLockConfirm(true);
      return;
    }

    submitDispatch();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 sm:p-4 z-50 animate-fadeIn">
        <div
          className="bg-white rounded-lg shadow-xl w-full max-w-4xl border border-gray-200 text-sm flex flex-col max-h-[min(92dvh,920px)]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dispatch-modal-title"
        >
          <div className="bg-[#001529] px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between text-white shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <Truck size={20} className="text-blue-300 shrink-0" />
              <h3 id="dispatch-modal-title" className="font-bold text-base sm:text-lg truncate">派車設定</h3>
            </div>
            <button type="button" onClick={onClose} className="text-gray-300 hover:text-white transition-colors shrink-0 ml-2">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-4">
            <p className="text-xs text-gray-500 mb-4">
              退貨單號：<span className="font-semibold text-gray-700">{record?.returnId}</span>
            </p>
            <DispatchSettingsForm
              dispatchSettings={dispatchSettings}
              returnForm={record?.detail?.returnForm}
              onChange={setDispatchSettings}
              formErrors={formErrors}
              clearFieldError={clearFieldError}
              fieldBorderClass={fieldBorderClass}
            />
          </div>

          <div className="px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 flex justify-end gap-3 border-t border-gray-100 shrink-0">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded hover:bg-gray-50 cursor-pointer">
              取消
            </button>
            <button type="button" onClick={handleConfirm} className="px-4 py-2 text-sm font-medium text-white bg-[#1890ff] hover:bg-blue-600 rounded cursor-pointer">
              確認
            </button>
          </div>
        </div>
      </div>

      {showTakeDateExpired && (
        <TakeDateExpiredModal onConfirm={handleTakeDateExpiredConfirm} />
      )}

      {showLockConfirm && (
        <DispatchLockConfirmModal
          onCancel={() => setShowLockConfirm(false)}
          onConfirm={() => {
            setShowLockConfirm(false);
            submitDispatch();
          }}
        />
      )}
    </>
  );
}
