const MOCK_TIME_KEY = 'urmart_mock_taiwan_time';
const TAIPEI_TZ = 'Asia/Taipei';

export function getTaiwanDateTimeParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TAIPEI_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const get = (type) => parts.find((part) => part.type === type)?.value ?? '0';
  return {
    year: Number(get('year')),
    month: Number(get('month')),
    day: Number(get('day')),
    hour: Number(get('hour')),
    minute: Number(get('minute')),
    second: Number(get('second')),
  };
}

export function getMockTaiwanDateTime() {
  if (typeof window === 'undefined') return null;
  const raw = sessionStorage.getItem(MOCK_TIME_KEY);
  if (!raw) return null;

  const [datePart, timePart = '00:00'] = raw.split('T');
  const [year, month, day] = datePart.split('-').map(Number);
  const [hour, minute] = timePart.split(':').map(Number);
  if (!year || !month || !day) return null;

  return { year, month, day, hour: hour || 0, minute: minute || 0, second: 0 };
}

export function getTaiwanDateTime() {
  return getMockTaiwanDateTime() || getTaiwanDateTimeParts();
}

export function setMockTaiwanDateTime(value) {
  sessionStorage.setItem(MOCK_TIME_KEY, value);
  window.dispatchEvent(new Event('urmart-mock-time-changed'));
}

export function clearMockTaiwanDateTime() {
  sessionStorage.removeItem(MOCK_TIME_KEY);
  window.dispatchEvent(new Event('urmart-mock-time-changed'));
}

export function formatTaiwanDateTimeDisplay(parts = getTaiwanDateTime()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${parts.year}-${pad(parts.month)}-${pad(parts.day)} ${pad(parts.hour)}:${pad(parts.minute)}`;
}

export function toTaiwanDate(parts) {
  return new Date(parts.year, parts.month - 1, parts.day);
}

export function toYyyyMMdd(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

export function yyyyMMddToDate(value) {
  const text = String(value ?? '').trim();
  if (text.length !== 8) return null;
  const year = Number(text.slice(0, 4));
  const month = Number(text.slice(4, 6));
  const day = Number(text.slice(6, 8));
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

export function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function isSunday(date) {
  return date.getDay() === 0;
}

export function getTodayYyyyMMdd(parts = getTaiwanDateTime()) {
  return toYyyyMMdd(toTaiwanDate(parts));
}

export function isAfterDailyCutoff(parts = getTaiwanDateTime(), hour, minute) {
  if (parts.hour > hour) return true;
  if (parts.hour === hour && parts.minute >= minute) return true;
  return false;
}
