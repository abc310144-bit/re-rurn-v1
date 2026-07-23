export const RETURN_ORDER_STATUSES = ['退貨中', '退貨完成'];

export const RETURN_PRODUCT_STATUSES = ['待收貨', '配送中', '部分驗入', '已驗入', '配送異常'];

export const RETURN_PRODUCT_STATUS_STOCKED_IN = '已驗入';

export const DEFAULT_RETURN_PRODUCT_STATUS = '待收貨';

export const DEFAULT_RETURN_ORDER_STATUS = '退貨中';

const LEGACY_PRODUCT_STATUS_MAP = {
  '待收貨 配送中': '待收貨',
  異常: '配送異常',
  已驗收: '已驗入',
};

function getProductQtyPair(product) {
  const actual = Number(product?.actualReturnQty ?? 0);
  const expected = Number(
    product?.expectedReturnQty ?? product?.maxQty ?? product?.quantity ?? 0,
  );
  return { actual, expected };
}

export function deriveProductStatusFromQty(product) {
  const { actual, expected } = getProductQtyPair(product);
  if (expected <= 0) return null;
  if (actual >= expected) return RETURN_PRODUCT_STATUS_STOCKED_IN;
  if (actual > 0) return '部分驗入';
  return null;
}

export function getReturnProductStatus(product) {
  let status = product?.productStatus;
  if (status && LEGACY_PRODUCT_STATUS_MAP[status]) {
    status = LEGACY_PRODUCT_STATUS_MAP[status];
  }

  const qtyStatus = deriveProductStatusFromQty(product);
  if (qtyStatus) return qtyStatus;

  if (status && RETURN_PRODUCT_STATUSES.includes(status)) return status;
  return DEFAULT_RETURN_PRODUCT_STATUS;
}

export function deriveReturnOrderStatus(record) {
  const products = record?.detail?.returnProducts;
  if (Array.isArray(products) && products.length > 0) {
    const allStockedIn = products.every(
      (product) => getReturnProductStatus(product) === RETURN_PRODUCT_STATUS_STOCKED_IN,
    );
    return allStockedIn ? '退貨完成' : '退貨中';
  }
  if (record?.returnStatus) return record.returnStatus;
  return DEFAULT_RETURN_ORDER_STATUS;
}

export function getReturnOrderStatus(record) {
  return deriveReturnOrderStatus(record);
}
