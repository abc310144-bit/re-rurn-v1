import { createDispatchSettingsFromReturn } from '../dispatchDefaults';
import DispatchSettingsForm from './DispatchSettingsForm';

export default function ReturnModalDispatchSection({
  returnForm, setReturnForm, formErrors, clearFieldError, fieldBorderClass
}) {
  const updateDispatchSettings = (dispatchSettings) => {
    setReturnForm({
      ...returnForm,
      dispatchSettings,
    });
  };

  return (
    <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100">
      <span className="text-sm font-semibold text-gray-700 block mb-2">
        是否派車 <span className="text-red-500">*</span>
      </span>
      <div className={`flex items-center gap-6 mb-1 ${formErrors.needsDispatch ? 'rounded border border-red-300 bg-red-50/30 px-3 py-2 -mx-3' : ''}`}>
        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={returnForm.needsDispatch === true}
            onChange={() => {
              setReturnForm({
                ...returnForm,
                needsDispatch: true,
                dispatchSettings: returnForm.needsDispatch === true
                  ? returnForm.dispatchSettings
                  : createDispatchSettingsFromReturn(returnForm)
              });
              clearFieldError('needsDispatch');
            }}
            className="w-4 h-4 text-[#1890ff] border-gray-300 rounded focus:ring-[#1890ff] focus:ring-offset-0 cursor-pointer"
          />
          <span className="text-sm text-gray-700">是</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={returnForm.needsDispatch === false}
            onChange={() => {
              setReturnForm({ ...returnForm, needsDispatch: false });
              clearFieldError('needsDispatch');
            }}
            className="w-4 h-4 text-[#1890ff] border-gray-300 rounded focus:ring-[#1890ff] focus:ring-offset-0 cursor-pointer"
          />
          <span className="text-sm text-gray-700">否</span>
        </label>
      </div>

      {returnForm.needsDispatch === true && (
        <div className="mt-4 pt-4 border-t border-gray-200 animate-fadeIn">
          <h4 className="text-sm font-bold text-gray-800 mb-3">派車設定</h4>
          <DispatchSettingsForm
            dispatchSettings={returnForm.dispatchSettings}
            returnForm={returnForm}
            onChange={updateDispatchSettings}
            formErrors={formErrors}
            clearFieldError={clearFieldError}
            fieldBorderClass={fieldBorderClass}
          />
        </div>
      )}
    </div>
  );
}
