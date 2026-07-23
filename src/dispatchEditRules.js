import {
  addDays,
  getTaiwanDateTime,
  isAfterDailyCutoff,
  toTaiwanDate,
  toYyyyMMdd,
} from './taiwanTime';

export function getTomorrowYyyyMMdd(parts = getTaiwanDateTime()) {
  const today = toTaiwanDate(parts);
  return toYyyyMMdd(addDays(today, 1));
}

export function isTakeDateTomorrow(takeDate, parts = getTaiwanDateTime()) {
  if (!takeDate) return false;
  return takeDate === getTomorrowYyyyMMdd(parts);
}

export function isInLockConfirmWindow(parts = getTaiwanDateTime()) {
  return isAfterDailyCutoff(parts, 16, 30) && !isAfterDailyCutoff(parts, 17, 0);
}

export function needsLockConfirmBeforeSubmit(dispatchSettings, parts = getTaiwanDateTime()) {
  const takeDate = dispatchSettings?.Order?.TakeDate;
  if (!takeDate) return false;
  return isInLockConfirmWindow(parts) && isTakeDateTomorrow(takeDate, parts);
}

export function canManageSavedDispatch(dispatchSettings, parts = getTaiwanDateTime()) {
  const takeDate = dispatchSettings?.Order?.TakeDate;
  if (!takeDate) {
    return { allowed: true, reason: '' };
  }

  if (!isAfterDailyCutoff(parts, 16, 30)) {
    return { allowed: true, reason: '' };
  }

  if (isTakeDateTomorrow(takeDate, parts)) {
    return {
      allowed: false,
      reason: '每日 16:30 後不可刪修取件日為隔日（D+1）的派車單',
    };
  }

  return { allowed: true, reason: '' };
}

export function hasSavedDispatch(record) {
  return Boolean(record?.detail?.dispatchSettings && record?.detail?.dispatchStatus === '已派車');
}
