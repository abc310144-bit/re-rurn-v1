import { formatAddressText } from './returnStorage';

const THERMOSPHERE_LABELS = {
  '0001': '常溫',
  '0002': '冷藏',
  '0003': '冷凍',
};

const SPEC_LABELS = {
  '0001': '60cm',
  '0002': '90cm',
  '0003': '120cm',
  '0004': '150cm',
};

const DELIVERY_TIME_LABELS = {
  '01': '13時前',
  '02': '14-18時',
  '04': '不指定',
};

const RECIPIENT_MODE_LABELS = {
  landan: '藍田',
  company: '公司',
  custom: '自訂',
};

function formatTakeDateDisplay(yyyyMMdd) {
  const value = String(yyyyMMdd || '').trim();
  if (!/^\d{8}$/.test(value)) return value || '—';
  return `${value.slice(0, 4)}/${value.slice(4, 6)}/${value.slice(6, 8)}`;
}

function formatPhoneValue(value) {
  const text = String(value ?? '').trim();
  return text || '—';
}

export function buildDispatchLogisticsRows(dispatchSettings, dispatchStatus = '已派車') {
  const order = dispatchSettings?.Order || {};

  return [
    { label: '派車狀態', value: dispatchStatus || '—' },
    { label: '取件日期', value: formatTakeDateDisplay(order.TakeDate) },
    { label: '希望配達時間', value: DELIVERY_TIME_LABELS[order.DeliveryTime] || order.DeliveryTime || '—' },
    { label: '是否到付', value: order.IsFreight === 'Y' ? '是' : '否' },
    { label: '溫層', value: THERMOSPHERE_LABELS[order.Thermosphere] || order.Thermosphere || '—' },
    { label: '規格', value: SPEC_LABELS[order.Spec] || order.Spec || '—' },
    { label: '寄件人姓名', value: order.SenderName },
    { label: '寄件人電話', value: formatPhoneValue(order.SenderTel) },
    { label: '寄件人手機', value: formatPhoneValue(order.SenderMobile) },
    { label: '寄件人地址', value: formatAddressText(order.SenderAddress) },
    { label: '收件人姓名', value: order.RecipientName },
    { label: '收件人電話', value: formatPhoneValue(order.RecipientTel) },
    { label: '收件人手機', value: formatPhoneValue(order.RecipientMobile) },
    {
      label: '收件地址類型',
      value: RECIPIENT_MODE_LABELS[order.RecipientAddressMode] || order.RecipientAddressMode || '—',
    },
    { label: '收件人地址', value: formatAddressText(order.RecipientAddress) },
  ];
}
