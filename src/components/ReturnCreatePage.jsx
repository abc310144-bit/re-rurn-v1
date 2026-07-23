import { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import ReturnFormWizard from './ReturnFormWizard';
import { navigateApp } from '../appRouting';
import { buildInitialReturnForm } from '../returnNavigation';
import {
  buildReturnRecordFromForm,
  generateReturnId,
  loadReturnDraft,
  removeReturnDraft,
  saveReturnRecord,
} from '../returnStorage';
import { validateReturnBasicForm } from '../returnFormValidation';

export default function ReturnCreatePage({ draftId }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [returnOrder, setReturnOrder] = useState(null);
  const [returnForm, setReturnForm] = useState(null);
  const [skuSearchInput, setSkuSearchInput] = useState('');
  const [selectedSearchSKUs, setSelectedSearchSKUs] = useState([]);
  const [appliedSearchSKUs, setAppliedSearchSKUs] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [validationToast, setValidationToast] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    if (!draftId) {
      setLoadError('找不到建立退貨所需的訂單資料，請從原訂單頁面重新點擊退貨。');
      return;
    }

    const draft = loadReturnDraft(draftId);
    if (!draft?.record) {
      setLoadError('退貨草稿已失效，請關閉此分頁並從原訂單重新開啟。');
      return;
    }

    setCurrentStep(1);
    setReturnOrder(draft.record);
    setReturnForm(buildInitialReturnForm(draft.record, draft.source));
    setSkuSearchInput('');
    setSelectedSearchSKUs([]);
    setAppliedSearchSKUs([]);
    setShowDropdown(false);
    setFormErrors({});
    setLoadError('');
  }, [draftId]);

  const showValidationToast = () => {
    setValidationToast(true);
    setTimeout(() => setValidationToast(false), 3000);
  };

  const handleStepChange = (nextStep) => {
    if (nextStep === 2) {
      const { isValid, errors } = validateReturnBasicForm(returnForm);
      if (!isValid) {
        setFormErrors(errors);
        showValidationToast();
        return;
      }
      setFormErrors({});
    }

    if (nextStep === 3) {
      const { isValid, errors } = validateReturnBasicForm(returnForm);
      if (!isValid) {
        setFormErrors(errors);
        showValidationToast();
        return;
      }
      setFormErrors({});
      if (!returnForm.assignedReturnId) {
        setReturnForm({
          ...returnForm,
          assignedReturnId: generateReturnId(returnForm.originalOrderId),
        });
      }
    }

    setCurrentStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirm = () => {
    const { isValid, errors } = validateReturnBasicForm(returnForm);
    if (!isValid) {
      setFormErrors(errors);
      showValidationToast();
      return;
    }

    const record = buildReturnRecordFromForm(returnForm, returnOrder);
    saveReturnRecord(record);
    removeReturnDraft(draftId);
    navigateApp({
      page: 'return_management',
      returnView: 'detail',
      returnId: record.id,
    });
  };

  if (loadError) {
    return (
      <div className="bg-white border border-red-200 rounded-lg p-6 text-sm text-red-600 animate-fadeIn">
        {loadError}
      </div>
    );
  }

  if (!returnForm || !returnOrder) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 text-sm text-gray-500 animate-fadeIn">
        載入退貨表單中...
      </div>
    );
  }

  return (
    <>
      <ReturnFormWizard
        returnOrder={returnOrder}
        returnForm={returnForm}
        setReturnForm={setReturnForm}
        formErrors={formErrors}
        setFormErrors={setFormErrors}
        skuSearchInput={skuSearchInput}
        setSkuSearchInput={setSkuSearchInput}
        selectedSearchSKUs={selectedSearchSKUs}
        setSelectedSearchSKUs={setSelectedSearchSKUs}
        appliedSearchSKUs={appliedSearchSKUs}
        setAppliedSearchSKUs={setAppliedSearchSKUs}
        showDropdown={showDropdown}
        setShowDropdown={setShowDropdown}
        currentStep={currentStep}
        onStepChange={handleStepChange}
        onConfirm={handleConfirm}
      />

      {validationToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-red-500 text-white px-5 py-3 rounded-lg shadow-lg flex items-center gap-2.5 animate-slideUp z-[60]">
          <AlertCircle size={18} />
          <span className="text-sm font-medium">請先填寫必填欄位</span>
        </div>
      )}
    </>
  );
}
