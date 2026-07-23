import {
  addDays,
  getTaiwanDateTime,
  isSunday,
  toTaiwanDate,
  toYyyyMMdd,
  yyyyMMddToDate,
  isAfterDailyCutoff,
} from './taiwanTime';

const WEEKDAY_LABELS = ['日', '一', '二', '三', '四', '五', '六'];

/** 自 baseDate 起往後數 count 個「非週日」之日（週日不計入天數） */
export function addDaysSkippingSundays(baseDate, count) {
  if (count <= 0) return new Date(baseDate);

  let current = new Date(baseDate);
  let counted = 0;

  while (counted < count) {
    current = addDays(current, 1);
    if (!isSunday(current)) {
      counted += 1;
    }
  }

  return current;
}

export function formatTakeDateLabel(value) {
  const date = yyyyMMddToDate(value);
  if (!date) return '—';
  const weekday = WEEKDAY_LABELS[date.getDay()];
  return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}（${weekday}）`;
}

export function getEarliestTakeDate(parts = getTaiwanDateTime()) {
  const today = toTaiwanDate(parts);
  const dayOffset = isAfterDailyCutoff(parts, 17, 0) ? 2 : 1;
  let candidate = addDays(today, dayOffset);

  if (isSunday(candidate)) {
    candidate = addDays(candidate, 1);
  }

  return toYyyyMMdd(candidate);
}

export function getLatestTakeDate(parts = getTaiwanDateTime()) {
  const today = toTaiwanDate(parts);
  const dayCount = isAfterDailyCutoff(parts, 17, 0) ? 8 : 7;
  return toYyyyMMdd(addDaysSkippingSundays(today, dayCount));
}

export function getTakeDateBounds(parts = getTaiwanDateTime()) {
  const earliest = getEarliestTakeDate(parts);
  const latest = getLatestTakeDate(parts);
  return {
    min: yyyyMMddToInputValue(earliest),
    max: yyyyMMddToInputValue(latest),
    minYyyyMMdd: earliest,
    maxYyyyMMdd: latest,
  };
}

export function yyyyMMddToInputValue(value) {
  const text = String(value ?? '').trim();
  if (text.length !== 8) return '';
  return `${text.slice(0, 4)}-${text.slice(4, 6)}-${text.slice(6, 8)}`;
}

export function dateInputValueToYyyyMMdd(value) {
  return String(value ?? '').replace(/-/g, '');
}

export function isTakeDateSelectable(value, parts = getTaiwanDateTime()) {
  const date = yyyyMMddToDate(value);
  if (!date) return false;

  const today = toTaiwanDate(parts);
  const { minYyyyMMdd, maxYyyyMMdd } = getTakeDateBounds(parts);
  const target = toYyyyMMdd(date);

  if (target === toYyyyMMdd(today)) return false;
  if (isSunday(date)) return false;
  if (target < minYyyyMMdd || target > maxYyyyMMdd) return false;
  return true;
}

export function needsTakeDateReselectAfterCutoff(dispatchSettings, parts = getTaiwanDateTime()) {
  const takeDate = dispatchSettings?.Order?.TakeDate;
  if (!takeDate) return false;
  if (!isAfterDailyCutoff(parts, 17, 0)) return false;
  return !isTakeDateSelectable(takeDate, parts);
}

export function getTakeDateRangeSummary(parts = getTaiwanDateTime()) {
  const { minYyyyMMdd, maxYyyyMMdd } = getTakeDateBounds(parts);
  const afterFive = isAfterDailyCutoff(parts, 17, 0);
  return {
    earliestLabel: formatTakeDateLabel(minYyyyMMdd),
    latestLabel: formatTakeDateLabel(maxYyyyMMdd),
    dayCount: afterFive ? 8 : 7,
    afterFive,
  };
}

export function getSelectableTakeDates(parts = getTaiwanDateTime()) {
  const { minYyyyMMdd, maxYyyyMMdd } = getTakeDateBounds(parts);
  const start = yyyyMMddToDate(minYyyyMMdd);
  const end = yyyyMMddToDate(maxYyyyMMdd);
  if (!start || !end) return [];

  const dates = [];
  let current = new Date(start);
  while (current <= end) {
    if (!isSunday(current)) {
      dates.push(toYyyyMMdd(current));
    }
    current = addDays(current, 1);
  }
  return dates;
}
