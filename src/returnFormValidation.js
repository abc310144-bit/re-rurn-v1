import { isTakeDateSelectable } from './takeDateRules';

function isBlank(value) {
  return !String(value ?? '').trim();
}

function isCustomRecipient(order) {
  return (order?.RecipientAddressMode || 'landan') === 'custom';
}

function requireField(errors, key, value) {
  if (isBlank(value)) {
    errors[key] = true;
  }
}

function requireAddress(errors, key, address) {
  const city = address?.city;
  const district = address?.district;
  const detail = address?.detail;
  if (isBlank(city) || isBlank(district) || isBlank(detail)) {
    errors[key] = true;
  }
}

function requireContact(errors, telKey, mobileKey, tel, mobile) {
  if (isBlank(tel) && isBlank(mobile)) {
    errors[telKey] = true;
    errors[mobileKey] = true;
  }
}

export function validateReturnBasicForm(returnForm) {
  const errors = {};
  requireField(errors, 'returnName', returnForm.returnName);
  requireField(errors, 'needsStockIn', returnForm.needsStockIn);
  requireField(errors, 'returnReason', returnForm.returnReason);
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateDispatchSettings(dispatchSettings) {
  const errors = {};
  const dispatch = dispatchSettings || {};
  const order = dispatch.Order || {};

  requireField(errors, 'takeDate', order.TakeDate);
  if (order.TakeDate && !isTakeDateSelectable(order.TakeDate)) {
    errors.takeDate = true;
  }

  if (isCustomRecipient(order)) {
    requireField(errors, 'recipientName', order.RecipientName);
    requireContact(errors, 'recipientTel', 'recipientMobile', order.RecipientTel, order.RecipientMobile);
    requireAddress(errors, 'recipientAddress', order.RecipientAddress);
  }

  if (order.ApplyOrderSenderInfo === false) {
    requireField(errors, 'senderName', order.SenderName);
    requireContact(errors, 'senderTel', 'senderMobile', order.SenderTel, order.SenderMobile);
    requireAddress(errors, 'senderAddress', order.SenderAddress);
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateReturnForm(returnForm, { enableAutoDispatch = false } = {}) {
  const errors = { ...validateReturnBasicForm(returnForm).errors };

  if (enableAutoDispatch) {
    if (returnForm.needsDispatch !== true && returnForm.needsDispatch !== false) {
      errors.needsDispatch = true;
    }

    if (returnForm.needsDispatch === true) {
      Object.assign(errors, validateDispatchSettings(returnForm.dispatchSettings).errors);
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
