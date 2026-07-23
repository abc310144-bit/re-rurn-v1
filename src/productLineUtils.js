export function buildProductLineKey(productId, expiryBatchNo = '') {
  return `${productId}__${expiryBatchNo}`;
}

export function deriveProductBarcode(productId) {
  return String(productId || '').trim();
}

export function createProductLineFromOrderItem(item) {
  const expiryBatchNo = item.expiryBatchNo || '';
  const maxQty = item.orderQty || 1;
  return {
    lineKey: buildProductLineKey(item.productId, expiryBatchNo),
    productId: item.productId,
    productName: item.productName,
    expiryBatchNo,
    barcode: item.barcode || deriveProductBarcode(item.productId),
    checked: true,
    quantity: maxQty,
    maxQty,
    actualReturnQty: item.actualReturnQty ?? 0,
    expectedReturnQty: item.expectedReturnQty ?? maxQty,
    returnReason: item.returnReason || '',
    productStatus: item.productStatus || '待收貨',
  };
}

export function getOrderLineKeys(items = []) {
  return new Set(
    items.map((item) => buildProductLineKey(item.productId, item.expiryBatchNo || ''))
  );
}
