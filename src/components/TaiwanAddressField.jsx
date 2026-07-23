import { TAIWAN_CITIES, TAIWAN_DISTRICTS } from '../taiwanDistricts';
import { normalizeAddressValue } from '../taiwanAddressUtils';

export default function TaiwanAddressField({
  label,
  required = false,
  value,
  onChange,
  hasError = false,
  onClearError,
  disabled = false,
}) {
  const address = normalizeAddressValue(value);
  const districts = address.city ? (TAIWAN_DISTRICTS[address.city] || []) : [];

  const borderClass = hasError ? 'border-red-500 bg-red-50/20' : 'border-gray-300';
  const selectClass = `w-full border rounded px-3 py-1.5 text-sm focus:outline-none focus:border-[#1890ff] bg-white ${borderClass}`;
  const inputClass = `w-full border rounded px-3 py-1.5 text-sm focus:outline-none focus:border-[#1890ff] ${borderClass}`;

  const disabledClass = disabled ? 'disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed' : '';

  const emitChange = (next) => {
    if (disabled) return;
    onChange?.(next);
    onClearError?.();
  };

  const handleCityChange = (city) => {
    emitChange({ city, district: '', detail: address.detail });
  };

  const handleDistrictChange = (district) => {
    emitChange({ ...address, district });
  };

  const handleDetailChange = (detail) => {
    emitChange({ ...address, detail });
  };

  return (
    <div className={`flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 ${label ? '' : 'sm:gap-0'}`}>
      {label ? (
        <label className="text-xs font-semibold text-gray-500 shrink-0 sm:pt-2 sm:min-w-[5.5rem]">
          {label}{required && <span className="text-red-500"> *</span>}
        </label>
      ) : null}
      <div className="flex-1 min-w-0 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <select
            value={address.city}
            onChange={(e) => handleCityChange(e.target.value)}
            disabled={disabled}
            className={`${selectClass} ${disabledClass}`}
          >
            <option value="">請選擇縣市</option>
            {TAIWAN_CITIES.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
          <select
            value={address.district}
            onChange={(e) => handleDistrictChange(e.target.value)}
            disabled={disabled || !address.city}
            className={`${selectClass} ${disabledClass}`}
          >
            <option value="">請選擇區域</option>
            {districts.map((district) => (
              <option key={district} value={district}>{district}</option>
            ))}
          </select>
        </div>
        <input
          type="text"
          value={address.detail}
          onChange={(e) => handleDetailChange(e.target.value)}
          disabled={disabled}
          className={`${inputClass} ${disabledClass}`}
          placeholder="請輸入詳細地址"
        />
      </div>
    </div>
  );
}
