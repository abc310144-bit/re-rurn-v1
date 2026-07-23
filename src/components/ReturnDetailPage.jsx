import { useEffect, useMemo, useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { enableAutoDispatch } from '../appConfig';
import { createDispatchSettingsFromReturn, finalizeDispatchForSave, normalizeDispatchSettings } from '../dispatchDefaults';
import { canManageSavedDispatch, hasSavedDispatch } from '../dispatchEditRules';
import { getReturnRecordById, updateReturnRecord } from '../returnStorage';
import { emptyAddress } from '../taiwanAddressUtils';
import ReturnDetailView from './ReturnDetailView';
import DispatchLogisticsSection from './DispatchLogisticsSection';
import DispatchModal from './DispatchModal';
import DemoTimePanel from './DemoTimePanel';

function buildReturnFormFromRecord(record) {
  const form = record?.detail?.returnForm;
  if (form) return form;

  return {
    returnName: record?.creatorShort || '',
    returnPhone: '',
    returnAddress: emptyAddress(),
  };
}

function getInitialDispatchSettings(record) {
  const saved = record?.detail?.dispatchSettings;
  if (saved) return normalizeDispatchSettings(saved);
  return createDispatchSettingsFromReturn(buildReturnFormFromRecord(record));
}

function disabledButtonClass(disabled) {
  return disabled
    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
    : 'bg-[#1890ff] text-white hover:bg-blue-600';
}

function outlineDisabledButtonClass(disabled) {
  return disabled
    ? 'border-gray-200 text-gray-400 bg-gray-100 cursor-not-allowed'
    : 'border-gray-300 text-gray-600 bg-white hover:bg-gray-50';
}

function tabButtonClass(active) {
  return `px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
    active
      ? 'border-[#1890ff] text-[#1890ff]'
      : 'border-transparent text-gray-500 hover:text-gray-700'
  }`;
}

export default function ReturnDetailPage({ returnId }) {
  const [record, setRecord] = useState(() => getReturnRecordById(returnId));
  const [activeTab, setActiveTab] = useState('return');
  const [dispatchOpen, setDispatchOpen] = useState(false);
  const [dispatchSuccessToast, setDispatchSuccessToast] = useState(false);
  const [cancelSuccessToast, setCancelSuccessToast] = useState(false);
  const [timeTick, setTimeTick] = useState(0);

  const initialDispatchSettings = useMemo(
    () => (record ? getInitialDispatchSettings(record) : null),
    [record]
  );

  const savedDispatch = hasSavedDispatch(record);
  const manageCheck = useMemo(() => {
    if (!savedDispatch) return { allowed: true, reason: '' };
    return canManageSavedDispatch(record?.detail?.dispatchSettings);
  }, [record, savedDispatch, timeTick]);

  useEffect(() => {
    if (!savedDispatch && activeTab === 'dispatch') {
      setActiveTab('return');
    }
  }, [savedDispatch, activeTab]);

  useEffect(() => {
    setRecord(getReturnRecordById(returnId));
  }, [returnId]);

  useEffect(() => {
    const refresh = () => setRecord(getReturnRecordById(returnId));
    window.addEventListener('urmart-return-records-changed', refresh);
    return () => window.removeEventListener('urmart-return-records-changed', refresh);
  }, [returnId]);

  useEffect(() => {
    const refreshTime = () => setTimeTick((tick) => tick + 1);
    window.addEventListener('urmart-mock-time-changed', refreshTime);
    return () => window.removeEventListener('urmart-mock-time-changed', refreshTime);
  }, []);

  if (!record) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 text-sm text-gray-500 animate-fadeIn">
        找不到退貨單資料。
      </div>
    );
  }

  const handleDispatchConfirm = (dispatchSettings) => {
    const finalized = finalizeDispatchForSave(dispatchSettings);
    const updated = updateReturnRecord(record.id, (current) => ({
      ...current,
      detail: {
        ...(current.detail || {}),
        dispatchSettings: finalized,
        dispatchStatus: '已派車',
      },
    }));

    if (updated) {
      setRecord(updated);
      setDispatchOpen(false);
      setActiveTab('dispatch');
      setDispatchSuccessToast(true);
      setTimeout(() => setDispatchSuccessToast(false), 3000);
    }
  };

  const handleCancelDispatch = () => {
    if (!window.confirm('確定要取消派車嗎？')) return;

    const updated = updateReturnRecord(record.id, (current) => {
      const nextDetail = { ...(current.detail || {}) };
      delete nextDetail.dispatchSettings;
      delete nextDetail.dispatchStatus;
      return { ...current, detail: nextDetail };
    });

    if (updated) {
      setRecord(updated);
      setActiveTab('return');
      setCancelSuccessToast(true);
      setTimeout(() => setCancelSuccessToast(false), 3000);
    }
  };

  const actionsDisabled = savedDispatch && !manageCheck.allowed;
  const showDispatchTab = enableAutoDispatch && savedDispatch;

  const dispatchManageActions = enableAutoDispatch && savedDispatch ? (
    <>
      <button
        type="button"
        onClick={() => setDispatchOpen(true)}
        disabled={actionsDisabled}
        title={actionsDisabled ? manageCheck.reason : ''}
        className={`px-4 py-1.5 text-sm rounded font-medium transition-colors ${disabledButtonClass(actionsDisabled)}`}
      >
        編輯派車
      </button>
      <button
        type="button"
        onClick={handleCancelDispatch}
        disabled={actionsDisabled}
        title={actionsDisabled ? manageCheck.reason : ''}
        className={`px-4 py-1.5 text-sm rounded font-medium border transition-colors ${outlineDisabledButtonClass(actionsDisabled)}`}
      >
        取消派車
      </button>
    </>
  ) : null;

  const headerActions = enableAutoDispatch && !savedDispatch ? (
    <button
      type="button"
      onClick={() => setDispatchOpen(true)}
      className={`px-4 py-1.5 text-sm rounded font-medium transition-colors ${disabledButtonClass(false)}`}
    >
      派車
    </button>
  ) : null;

  return (
    <>
      {showDispatchTab ? (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm animate-fadeIn">
          <div className="px-5 sm:px-8 pt-5 border-b border-[#f0f0f0]">
            <div className="flex border-b border-gray-200">
              <button type="button" onClick={() => setActiveTab('return')} className={tabButtonClass(activeTab === 'return')}>
                退貨單檢視
              </button>
              <button type="button" onClick={() => setActiveTab('dispatch')} className={tabButtonClass(activeTab === 'dispatch')}>
                派車物流資訊
              </button>
            </div>
          </div>

          <div className="px-5 sm:px-8 py-6">
            {activeTab === 'return' ? (
              <ReturnDetailView record={record} embedded />
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-end gap-2 mb-4">
                  {dispatchManageActions}
                </div>
                <DispatchLogisticsSection
                  embedded
                  dispatchSettings={record.detail?.dispatchSettings}
                  dispatchStatus={record.detail?.dispatchStatus}
                />
              </>
            )}
          </div>
        </div>
      ) : (
        <ReturnDetailView
          record={record}
          title="退貨單檢視"
          headerActions={headerActions}
        />
      )}

      {dispatchOpen && initialDispatchSettings && (
        <DispatchModal
          record={record}
          initialDispatchSettings={initialDispatchSettings}
          onClose={() => setDispatchOpen(false)}
          onConfirm={handleDispatchConfirm}
        />
      )}

      {dispatchSuccessToast && (
        <div className="fixed bottom-6 right-6 z-[70] flex items-center gap-2 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg animate-fadeIn">
          <CheckCircle size={18} />
          <span className="text-sm font-medium">派車設定已儲存</span>
        </div>
      )}

      {cancelSuccessToast && (
        <div className="fixed bottom-6 right-6 z-[70] flex items-center gap-2 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg animate-fadeIn">
          <CheckCircle size={18} />
          <span className="text-sm font-medium">已取消派車</span>
        </div>
      )}

      {enableAutoDispatch && <DemoTimePanel />}
    </>
  );
}
