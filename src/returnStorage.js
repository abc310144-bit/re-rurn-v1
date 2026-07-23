import {
  DEFAULT_RETURN_PRODUCT_STATUS,
  deriveReturnOrderStatus,
} from './returnStatus';

export const RETURN_RECORDS_KEY = 'urmart_return_records';
export const RETURN_DRAFT_PREFIX = 'urmart_return_draft_';

export const DEFAULT_RETURN_RECORDS = [
  { id: '7756', channel: 'UrMart 線上', returnType: '入庫', warehouse: '果貿', returnId: 'UTC1780270', originalOrderId: 'UM0001735881', creatorShort: '', actualQty: 4, expectedQty: 4, createDate: '2026-07-16', creator: 'pi09569', stockInTime: '2026-07-16', postalCode: '807', invoiceNumber: 'AB12345678', invoiceAmount: '1,280', invoiceOperation: '已開立', invoiceCreator: 'pi09569', returnStatus: '退貨完成' },
  { id: '7755', channel: '實體-寶雅', returnType: '入庫', warehouse: '藍田海外', returnId: 'URS0000006575', originalOrderId: 'VN00009195', creatorShort: '陳麒', actualQty: 2, expectedQty: 2, createDate: '2026-07-16', creator: 'henry.huang', stockInTime: '2026-07-16', postalCode: '106', invoiceNumber: 'CD87654321', invoiceAmount: '560', invoiceOperation: '待回壓', invoiceCreator: 'henry.huang', returnStatus: '退貨完成' },
  { id: '7754', channel: 'UrMart 線上', returnType: '報廢', warehouse: '藍田', returnId: 'UTC1780132', originalOrderId: 'UM0001735880', creatorShort: '', actualQty: 3, expectedQty: 3, createDate: '2026-07-15', creator: 'pi09569', stockInTime: '2026-07-15', postalCode: '338', invoiceNumber: '', invoiceAmount: '', invoiceOperation: '', invoiceCreator: '', returnStatus: '退貨中' },
];

function readUserRecords() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(RETURN_RECORDS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeUserRecords(records) {
  localStorage.setItem(RETURN_RECORDS_KEY, JSON.stringify(records));
}

export function getAllReturnRecords() {
  const userRecords = readUserRecords();
  const userIds = new Set(userRecords.map((item) => item.id));
  const seeded = DEFAULT_RETURN_RECORDS.filter((item) => !userIds.has(item.id));
  return [...userRecords, ...seeded];
}

export function getReturnRecordById(id) {
  return getAllReturnRecords().find((item) => item.id === id) || null;
}

export function getNextReturnListId() {
  const all = getAllReturnRecords();
  const maxId = all.reduce((max, item) => Math.max(max, parseInt(item.id, 10) || 0), 0);
  return String(maxId + 1);
}

export function generateReturnId(originalOrderId) {
  const randomSuffix = Math.floor(100000 + Math.random() * 900000);
  const orderPart = originalOrderId || 'NEW';
  return `RT-${orderPart}-${randomSuffix}`;
}

export function saveReturnRecord(record) {
  const userRecords = readUserRecords();
  writeUserRecords([record, ...userRecords]);
  window.dispatchEvent(new Event('urmart-return-records-changed'));
}

export function updateReturnRecord(id, updater) {
  const existing = getReturnRecordById(id);
  if (!existing) return null;

  const updated = typeof updater === 'function' ? updater(existing) : { ...existing, ...updater };
  const userRecords = readUserRecords();
  const hasUserCopy = userRecords.some((item) => item.id === id);

  if (hasUserCopy) {
    writeUserRecords(userRecords.map((item) => (item.id === id ? updated : item)));
  } else {
    writeUserRecords([updated, ...userRecords]);
  }

  window.dispatchEvent(new Event('urmart-return-records-changed'));
  return updated;
}

export function saveReturnDraft(draftId, payload) {
  sessionStorage.setItem(`${RETURN_DRAFT_PREFIX}${draftId}`, JSON.stringify(payload));
}

export function loadReturnDraft(draftId) {
  try {
    const raw = sessionStorage.getItem(`${RETURN_DRAFT_PREFIX}${draftId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function removeReturnDraft(draftId) {
  sessionStorage.removeItem(`${RETURN_DRAFT_PREFIX}${draftId}`);
}

export function formatAddressText(address) {
  if (!address || typeof address === 'string') return address || '';
  const { city = '', district = '', detail = '' } = address;
  return `${city}${district}${detail}`.trim();
}

export function getReturnPostalCode(record) {
  const form = record?.detail?.returnForm;
  return (
    record?.postalCode
    || form?.postalCode
    || form?.returnAddress?.postalCode
    || ''
  );
}

export function getReturnInvoiceFields(record) {
  const form = record?.detail?.returnForm;
  return {
    invoiceNumber: record?.invoiceNumber || form?.invoiceNumber || '',
    invoiceAmount: record?.invoiceAmount ?? form?.invoiceAmount ?? '',
    invoiceOperation: record?.invoiceOperation || form?.invoiceOperation || '',
    invoiceCreator: record?.invoiceCreator || form?.invoiceCreator || '',
  };
}

export function buildReturnRecordFromForm(returnForm, sourceRecord) {
  const today = new Date().toISOString().slice(0, 10);
  const returnProducts = returnForm.products
    .filter((p) => p.checked)
    .map((p, index) => ({
      ...p,
      id: p.id || index + 1,
      barcode: p.barcode || p.productId,
      actualReturnQty: p.actualReturnQty ?? 0,
      expectedReturnQty: p.expectedReturnQty ?? p.maxQty ?? p.quantity ?? 0,
      returnReason: p.returnReason || returnForm.returnReason || '',
      productStatus: p.productStatus || DEFAULT_RETURN_PRODUCT_STATUS,
    }));
  const actualQty = returnProducts.reduce((sum, p) => sum + (p.quantity || 0), 0);
  const expectedQty = returnForm.products.reduce((sum, p) => sum + (p.maxQty || p.quantity || 0), 0);

  const record = {
    id: getNextReturnListId(),
    channel: returnForm.returnChannel,
    returnType: returnForm.needsStockIn,
    warehouse: returnForm.needsStockIn === '入庫' ? '藍田' : '—',
    returnId: returnForm.assignedReturnId || generateReturnId(returnForm.originalOrderId),
    originalOrderId: returnForm.originalOrderId,
    creatorShort: returnForm.returnName,
    actualQty,
    expectedQty,
    createDate: today,
    creator: 'demo.user',
    stockInTime: returnForm.needsStockIn === '入庫' ? today : '',
    postalCode: returnForm.postalCode || returnForm.returnAddress?.postalCode || '',
    invoiceNumber: '',
    invoiceAmount: '',
    invoiceOperation: '',
    invoiceCreator: '',
    detail: {
      returnForm,
      sourceRecord,
      returnProducts,
      noReturnProducts: returnForm.products.filter((p) => !p.checked),
    },
  };

  return {
    ...record,
    returnStatus: deriveReturnOrderStatus(record),
  };
}
