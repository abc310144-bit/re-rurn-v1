import TaiwanAddressField from './TaiwanAddressField';
import TakeDatePicker from './TakeDatePicker';
import { emptyAddress } from '../taiwanAddressUtils';
import { applyOrderSenderToDispatch, getRecipientPresetByMode, getSpecOptionsForThermosphere, normalizeSpecForThermosphere, usesOrderSenderInfo } from '../dispatchDefaults';

function DispatchField({ label, required, hint, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 mb-1">
        {label}{required && <span className="text-red-500"> *</span>}
      </label>
      {children}
      {hint && <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">{hint}</p>}
    </div>
  );
}

export default function DispatchSettingsForm({
  dispatchSettings,
  onChange,
  returnForm = null,
  formErrors = {},
  clearFieldError = () => {},
  fieldBorderClass = () => 'border-gray-300',
}) {
  const dispatch = dispatchSettings || { Order: {} };
  const order = dispatch.Order || {};

  const inputClass = 'w-full border rounded px-3 py-1.5 text-sm focus:outline-none focus:border-[#1890ff]';
  const selectClass = `${inputClass} bg-white`;

  const setDispatchSettings = (next) => {
    onChange?.(next);
  };

  const updateOrder = (key, value, ...errorKeys) => {
    clearFieldError(...errorKeys);
    setDispatchSettings({
      ...dispatch,
      Order: { ...order, [key]: value },
    });
  };

  const updateOrderAddress = (key, value, errorKey) => {
    clearFieldError(errorKey);
    setDispatchSettings({
      ...dispatch,
      Order: { ...order, [key]: value },
    });
  };

  const recipientAddressMode = order.RecipientAddressMode || 'landan';
  const isCustomRecipientAddress = recipientAddressMode === 'custom';
  const applyOrderSender = usesOrderSenderInfo(order);
  const thermosphere = order.Thermosphere || '0001';
  const specOptions = getSpecOptionsForThermosphere(thermosphere);
  const specValue = normalizeSpecForThermosphere(order.Spec || '0001', thermosphere);

  const handleThermosphereChange = (value) => {
    clearFieldError('thermosphere');
    setDispatchSettings({
      ...dispatch,
      Order: {
        ...order,
        Thermosphere: value,
        Spec: normalizeSpecForThermosphere(order.Spec || '0001', value),
      },
    });
  };

  const handleApplyOrderSenderChange = (useOrderInfo) => {
    clearFieldError('senderName', 'senderTel', 'senderMobile', 'senderAddress');
    if (useOrderInfo) {
      setDispatchSettings(applyOrderSenderToDispatch({
        ...dispatch,
        Order: { ...order, ApplyOrderSenderInfo: true },
      }, returnForm));
      return;
    }
    setDispatchSettings({
      ...dispatch,
      Order: { ...order, ApplyOrderSenderInfo: false },
    });
  };

  const handleRecipientAddressMode = (mode) => {
    clearFieldError('recipientAddress', 'recipientName', 'recipientTel', 'recipientMobile');
    const nextOrder = {
      ...order,
      RecipientAddressMode: mode,
    };
    if (mode !== 'custom') {
      Object.assign(nextOrder, getRecipientPresetByMode(mode));
    }
    setDispatchSettings({
      ...dispatch,
      Order: nextOrder,
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <h5 className="text-xs font-bold text-[#1890ff] tracking-wide mb-3">訂單資料</h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <DispatchField label="溫層" required>
            <select value={thermosphere} onChange={(e) => handleThermosphereChange(e.target.value)} className={selectClass}>
              <option value="0001">常溫</option>
              <option value="0002">冷藏</option>
              <option value="0003">冷凍</option>
            </select>
          </DispatchField>
          <DispatchField label="規格" required>
            <select value={specValue} onChange={(e) => updateOrder('Spec', e.target.value)} className={selectClass}>
              {specOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </DispatchField>
        </div>
      </div>

      <div>
        <h5 className="text-xs font-bold text-[#1890ff] tracking-wide mb-3">取派件設定</h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <DispatchField label="取件日期" required>
            <TakeDatePicker
              value={order.TakeDate || ''}
              onChange={(next) => updateOrder('TakeDate', next, 'takeDate')}
              hasError={Boolean(formErrors.takeDate)}
              onClearError={() => clearFieldError('takeDate')}
            />
          </DispatchField>
          <DispatchField label="希望配達時間" required hint="01：13時前、02：14-18時、04：不指定。">
            <select value={order.DeliveryTime || '04'} onChange={(e) => updateOrder('DeliveryTime', e.target.value)} className={selectClass}>
              <option value="01">13時前</option>
              <option value="02">14-18時</option>
              <option value="04">不指定</option>
            </select>
          </DispatchField>
          <DispatchField label="是否到付" required hint="Y：是、N：否。">
            <select value={order.IsFreight === 'Y' ? 'Y' : 'N'} onChange={(e) => updateOrder('IsFreight', e.target.value)} className={selectClass}>
              <option value="N">否</option>
              <option value="Y">是</option>
            </select>
          </DispatchField>
        </div>
      </div>

      <div>
        <h5 className="text-xs font-bold text-[#1890ff] tracking-wide mb-3">寄件人設定</h5>
        <div className="space-y-4">
          <div>
            <span className="block text-xs font-semibold text-gray-500 mb-2">
              是否套用該訂單之通路/訂購人基本資料
            </span>
            <div className="flex items-center gap-6">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={applyOrderSender}
                  onChange={() => handleApplyOrderSenderChange(true)}
                  className="w-4 h-4 text-[#1890ff] border-gray-300 rounded focus:ring-[#1890ff] focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-sm text-gray-700">是</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={!applyOrderSender}
                  onChange={() => handleApplyOrderSenderChange(false)}
                  className="w-4 h-4 text-[#1890ff] border-gray-300 rounded focus:ring-[#1890ff] focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-sm text-gray-700">否</span>
              </label>
            </div>
          </div>

          {!applyOrderSender && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 animate-fadeIn">
              <DispatchField label="寄件人姓名" required hint="寄件人姓名。">
                <input type="text" maxLength={30} value={order.SenderName || ''} onChange={(e) => updateOrder('SenderName', e.target.value, 'senderName')} className={`${inputClass} ${fieldBorderClass('senderName')}`} />
              </DispatchField>
              <DispatchField label="寄件人電話" required hint="允許空白；非空白僅允許數字及「-」。電話、手機擇一必填。">
                <input type="text" maxLength={20} value={order.SenderTel || ''} onChange={(e) => updateOrder('SenderTel', e.target.value, 'senderTel', 'senderMobile')} className={`${inputClass} ${fieldBorderClass('senderTel')}`} />
              </DispatchField>
              <DispatchField label="寄件人手機" required hint="允許空白；非空白僅允許 09 開頭格式。電話、手機擇一必填。">
                <input type="text" maxLength={20} value={order.SenderMobile || ''} onChange={(e) => updateOrder('SenderMobile', e.target.value, 'senderTel', 'senderMobile')} className={`${inputClass} ${fieldBorderClass('senderMobile')}`} placeholder="09xxxxxxxx" />
              </DispatchField>
              <div className="md:col-span-2">
                <TaiwanAddressField
                  label="寄件人地址"
                  required
                  value={order.SenderAddress || emptyAddress()}
                  onChange={(addr) => updateOrderAddress('SenderAddress', addr, 'senderAddress')}
                  hasError={Boolean(formErrors.senderAddress)}
                  onClearError={() => clearFieldError('senderAddress')}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div>
        <h5 className="text-xs font-bold text-[#1890ff] tracking-wide mb-3">收件人設定</h5>
        <div className="space-y-4">
          <div>
            <span className="block text-xs font-semibold text-gray-500 mb-2">
              收件人地址 <span className="text-red-500">*</span>
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={recipientAddressMode === 'landan'}
                  onChange={() => handleRecipientAddressMode('landan')}
                  className="w-4 h-4 text-[#1890ff] border-gray-300 rounded focus:ring-[#1890ff] focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-sm text-gray-700">藍田</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={recipientAddressMode === 'company'}
                  onChange={() => handleRecipientAddressMode('company')}
                  className="w-4 h-4 text-[#1890ff] border-gray-300 rounded focus:ring-[#1890ff] focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-sm text-gray-700">公司</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={recipientAddressMode === 'custom'}
                  onChange={() => handleRecipientAddressMode('custom')}
                  className="w-4 h-4 text-[#1890ff] border-gray-300 rounded focus:ring-[#1890ff] focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-sm text-gray-700">自訂</span>
              </label>
            </div>
          </div>

          {isCustomRecipientAddress && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 animate-fadeIn">
              <DispatchField label="收件人姓名" required hint="收件人姓名。">
                <input type="text" maxLength={30} value={order.RecipientName || ''} onChange={(e) => updateOrder('RecipientName', e.target.value, 'recipientName')} className={`${inputClass} ${fieldBorderClass('recipientName')}`} />
              </DispatchField>
              <DispatchField label="收件人電話" required hint="允許空白；非空白僅允許數字及「-」。電話、手機擇一必填。">
                <input type="text" maxLength={20} value={order.RecipientTel || ''} onChange={(e) => updateOrder('RecipientTel', e.target.value, 'recipientTel', 'recipientMobile')} className={`${inputClass} ${fieldBorderClass('recipientTel')}`} />
              </DispatchField>
              <DispatchField label="收件人手機" required hint="允許空白；非空白僅允許 09 開頭格式。電話、手機擇一必填。">
                <input type="text" maxLength={20} value={order.RecipientMobile || ''} onChange={(e) => updateOrder('RecipientMobile', e.target.value, 'recipientTel', 'recipientMobile')} className={`${inputClass} ${fieldBorderClass('recipientMobile')}`} placeholder="09xxxxxxxx" />
              </DispatchField>
              <div className="md:col-span-2">
                <TaiwanAddressField
                  label="收件人地址"
                  required
                  value={order.RecipientAddress || emptyAddress()}
                  onChange={(addr) => updateOrderAddress('RecipientAddress', addr, 'recipientAddress')}
                  hasError={Boolean(formErrors.recipientAddress)}
                  onClearError={() => clearFieldError('recipientAddress')}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
