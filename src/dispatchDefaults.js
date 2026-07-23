import { emptyAddress, parseTaiwanAddress } from './taiwanAddressUtils';

export const MOCK_CONTRACT = {
  CustomerId: '471494100035',
  CustomerToken: 'URMART-DEMO-AUTH-20260713001',
};

export const MOCK_RECIPIENT = {
  RecipientName: '藍田倉庫',
  RecipientTel: '',
  RecipientMobile: '0970510523',
  RecipientAddress: parseTaiwanAddress('338 桃園市蘆竹區榮安路7號B區'),
};

export const RECIPIENT_PRESETS = {
  landan: MOCK_RECIPIENT,
  company: {
    RecipientName: 'UrMart 股份有限公司',
    RecipientTel: '02-87724166',
    RecipientMobile: '',
    RecipientAddress: parseTaiwanAddress('106 臺北市大安區敦化南路二段105號'),
  },
};

export function getRecipientPresetByMode(mode) {
  return RECIPIENT_PRESETS[mode] || RECIPIENT_PRESETS.landan;
}

export function getRecipientAddressByMode(mode) {
  return getRecipientPresetByMode(mode).RecipientAddress;
}

function splitPhone(phone) {
  const digits = (phone || '').replace(/\D/g, '');
  const isMobile = /^09\d{8}$/.test(digits.slice(0, 10));
  return {
    tel: isMobile ? '' : (phone || ''),
    mobile: isMobile ? (phone || '') : '',
  };
}

function getSenderFromReturnForm(returnForm) {
  const { tel, mobile } = splitPhone(returnForm.returnPhone);
  return {
    SenderName: returnForm.returnName || '',
    SenderTel: tel,
    SenderMobile: mobile,
    SenderAddress: returnForm.returnAddress || emptyAddress(),
  };
}

export function usesOrderSenderInfo(order) {
  return order?.ApplyOrderSenderInfo !== false;
}

export function applyOrderSenderToDispatch(dispatchSettings, returnForm) {
  if (!returnForm || !usesOrderSenderInfo(dispatchSettings?.Order)) {
    return dispatchSettings;
  }
  const dispatch = dispatchSettings || { Order: {} };
  const order = dispatch.Order || {};
  return {
    ...dispatch,
    Order: {
      ...order,
      ApplyOrderSenderInfo: true,
      ...getSenderFromReturnForm(returnForm),
    },
  };
}

export function normalizeSpecForThermosphere(spec, thermosphere = '0001') {
  const normalizedSpec = spec || '0001';
  if (thermosphere !== '0001' && normalizedSpec === '0004') {
    return '0003';
  }
  return normalizedSpec;
}

export function getSpecOptionsForThermosphere(thermosphere = '0001') {
  const options = [
    { value: '0001', label: '60cm' },
    { value: '0002', label: '90cm' },
    { value: '0003', label: '120cm' },
  ];
  if (thermosphere === '0001') {
    options.push({ value: '0004', label: '150cm' });
  }
  return options;
}

export function normalizeDispatchSettings(dispatchSettings) {
  const dispatch = dispatchSettings || { Order: {} };
  const order = dispatch.Order || {};
  const mode = order.RecipientAddressMode || 'landan';
  const preset = mode !== 'custom' ? getRecipientPresetByMode(mode) : null;
  const thermosphere = order.Thermosphere || '0001';
  return {
    ...dispatch,
    Order: {
      ...order,
      ...(preset || {}),
      Thermosphere: thermosphere,
      Spec: normalizeSpecForThermosphere(order.Spec, thermosphere),
      DeliveryTime: order.DeliveryTime || '04',
      IsFreight: order.IsFreight === 'Y' ? 'Y' : 'N',
      RecipientAddressMode: mode,
      ApplyOrderSenderInfo: order.ApplyOrderSenderInfo !== false,
    },
  };
}

function generateDemoObtNumber() {
  const suffix = String(Date.now()).slice(-11);
  return `7${suffix}`.slice(0, 12);
}

export function finalizeDispatchForSave(dispatchSettings) {
  const normalized = normalizeDispatchSettings(dispatchSettings);
  const order = normalized.Order || {};
  if (normalized.PrintType === '01' && !String(order.OBTNumber || '').trim()) {
    return {
      ...normalized,
      Order: {
        ...order,
        OBTNumber: generateDemoObtNumber(),
      },
    };
  }
  return normalized;
}

export function createDispatchSettingsFromReturn(returnForm) {
  return normalizeDispatchSettings({
    CustomerId: MOCK_CONTRACT.CustomerId,
    CustomerToken: MOCK_CONTRACT.CustomerToken,
    PrintType: '01',
    Order: {
      OBTNumber: '',
      Thermosphere: '0001',
      Spec: '0001',
      ...MOCK_RECIPIENT,
      RecipientAddressMode: 'landan',
      ...getSenderFromReturnForm(returnForm),
      ApplyOrderSenderInfo: true,
      TakeDate: '',
      DeliveryTime: '04',
      IsFreight: 'N',
    },
  });
}

export function createEmptyDispatchSettings() {
  return createDispatchSettingsFromReturn({
    returnName: '',
    returnPhone: '',
    returnAddress: emptyAddress(),
  });
}

export function syncSenderAddressFromReturn(returnForm) {
  const dispatch = returnForm.dispatchSettings || { Order: {} };
  return {
    ...returnForm,
    dispatchSettings: applyOrderSenderToDispatch(
      usesOrderSenderInfo(dispatch.Order)
        ? dispatch
        : {
            ...dispatch,
            Order: {
              ...(dispatch.Order || {}),
              SenderAddress: returnForm.returnAddress || emptyAddress(),
            },
          },
      returnForm,
    ),
  };
}
