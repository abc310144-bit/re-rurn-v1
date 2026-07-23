import { TAIWAN_CITIES, TAIWAN_DISTRICTS } from './taiwanDistricts';

export function emptyAddress() {
  return { city: '', district: '', detail: '' };
}

function normalizeAddressText(text) {
  return String(text ?? '').trim().replace(/台/g, '臺');
}

export function parseTaiwanAddress(raw) {
  const original = String(raw ?? '').trim();
  if (!original) return emptyAddress();

  let text = normalizeAddressText(original);
  text = text.replace(/^\d{3,5}\s*/, '');

  const cities = [...TAIWAN_CITIES].sort((a, b) => b.length - a.length);
  for (const city of cities) {
    if (!text.startsWith(city)) continue;

    const afterCity = text.slice(city.length);
    const districts = [...(TAIWAN_DISTRICTS[city] || [])].sort((a, b) => b.length - a.length);
    for (const district of districts) {
      if (afterCity.startsWith(district)) {
        return {
          city,
          district,
          detail: afterCity.slice(district.length).trim(),
        };
      }
    }

    return {
      city,
      district: '',
      detail: afterCity.trim(),
    };
  }

  return {
    city: '',
    district: '',
    detail: original,
  };
}

export function normalizeAddressValue(value) {
  if (!value) return emptyAddress();
  if (typeof value === 'object' && ('city' in value || 'district' in value || 'detail' in value)) {
    return {
      city: value.city || '',
      district: value.district || '',
      detail: value.detail || '',
    };
  }
  return parseTaiwanAddress(value);
}

export function isAddressComplete(address) {
  const addr = normalizeAddressValue(address);
  return Boolean(addr.city?.trim() && addr.district?.trim() && addr.detail?.trim());
}
