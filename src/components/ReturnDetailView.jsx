import { formatAddressText, getReturnInvoiceFields, getReturnPostalCode } from '../returnStorage';
import { getReturnProductStatus } from '../returnStatus';

const VISIBLE_PRODUCT_ROWS = 10;
const PRODUCT_TABLE_ROW_HEIGHT_PX = 44;
const PRODUCT_TABLE_MAX_HEIGHT_PX = PRODUCT_TABLE_ROW_HEIGHT_PX * (VISIBLE_PRODUCT_ROWS + 1);

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start py-3 border-b border-[#f0f0f0] text-sm">
      <div className="w-40 sm:w-48 shrink-0 text-gray-800 font-medium">{label}</div>
      <div className="flex-1 text-gray-700 break-words">{value || '—'}</div>
    </div>
  );
}

export default function ReturnDetailView({
  record,
  title = '退貨單檢視',
  headerActions = null,
  isPreview = false,
  embedded = false,
}) {
  if (!record) return null;

  const detail = record.detail;
  const form = detail?.returnForm;
  const returnProducts = detail?.returnProducts || [];
  const enableProductScroll = returnProducts.length > VISIBLE_PRODUCT_ROWS;
  const postalCode = getReturnPostalCode(record);
  const invoice = getReturnInvoiceFields(record);

  const content = (
    <div className={embedded ? '' : 'px-5 sm:px-8 py-6'}>
      <div className="max-w-3xl">
        <DetailRow label="編號" value={record.id} />
        <DetailRow label="退貨單號" value={record.returnId} />
        <DetailRow label="原始訂單單號" value={record.originalOrderId} />
        <DetailRow label="建立人員" value={record.creator} />
        <DetailRow label="建立時間" value={record.createDate} />
        <DetailRow label="通路/平台" value={record.channel} />
        <DetailRow label="退貨類型" value={record.returnType} />
        <DetailRow label="入庫倉庫" value={record.warehouse} />
        <DetailRow label="退件人" value={form?.returnName || record.creatorShort} />
        <DetailRow label="退件人電話" value={form?.returnPhone} />
        <DetailRow label="郵遞區號" value={postalCode} />
        <DetailRow label="退件人地址" value={formatAddressText(form?.returnAddress)} />
        <DetailRow label="實際入庫時間" value={record.stockInTime} />
        <DetailRow label="備註" value={form?.remark} />
        <DetailRow label="發票號碼" value={invoice.invoiceNumber} />
        <DetailRow label="發票金額" value={invoice.invoiceAmount} />
        <DetailRow label="發票作業" value={invoice.invoiceOperation} />
        <DetailRow label="發票建立人員" value={invoice.invoiceCreator} />
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">退貨商品明細</h3>
        <div className="border border-[#f0f0f0] overflow-x-auto">
          <div
            className={enableProductScroll ? 'overflow-y-auto' : ''}
            style={enableProductScroll ? { maxHeight: `${PRODUCT_TABLE_MAX_HEIGHT_PX}px` } : undefined}
          >
            <table className="w-full text-left text-xs min-w-[960px]">
              <thead>
                <tr className="bg-[#fafafa] border-b border-[#f0f0f0] text-gray-700">
                  <th className="sticky top-0 z-10 bg-[#fafafa] px-4 py-3 font-semibold whitespace-nowrap">ID</th>
                  <th className="sticky top-0 z-10 bg-[#fafafa] px-4 py-3 font-semibold whitespace-nowrap">SKU(品號)</th>
                  <th className="sticky top-0 z-10 bg-[#fafafa] px-4 py-3 font-semibold whitespace-nowrap">商品名稱</th>
                  <th className="sticky top-0 z-10 bg-[#fafafa] px-4 py-3 font-semibold whitespace-nowrap">barcode</th>
                  <th className="sticky top-0 z-10 bg-[#fafafa] px-4 py-3 font-semibold whitespace-nowrap text-center">實際退貨數量</th>
                  <th className="sticky top-0 z-10 bg-[#fafafa] px-4 py-3 font-semibold whitespace-nowrap text-center">預計退貨數量</th>
                  <th className="sticky top-0 z-10 bg-[#fafafa] px-4 py-3 font-semibold whitespace-nowrap">狀態</th>
                  <th className="sticky top-0 z-10 bg-[#fafafa] px-4 py-3 font-semibold whitespace-nowrap">退貨原因</th>
                </tr>
              </thead>
              <tbody>
                {returnProducts.map((item, index) => (
                  <tr key={item.lineKey} className="border-b border-[#f0f0f0]">
                    <td className="px-4 py-3 text-gray-700">{item.id ?? index + 1}</td>
                    <td className="px-4 py-3 text-gray-800">{item.productId}</td>
                    <td className="px-4 py-3 text-gray-800">{item.productName}</td>
                    <td className="px-4 py-3 text-gray-600">{item.barcode || item.productId || '—'}</td>
                    <td className="px-4 py-3 text-center text-gray-800">{item.actualReturnQty ?? 0}</td>
                    <td className="px-4 py-3 text-center text-gray-800">{item.expectedReturnQty ?? item.maxQty ?? '—'}</td>
                    <td className="px-4 py-3 text-gray-700">{getReturnProductStatus(item)}</td>
                    <td className="px-4 py-3 text-gray-600">{item.returnReason || form?.returnReason || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm animate-fadeIn">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-5 border-b border-[#f0f0f0]">
        <h2 className="text-lg font-medium text-gray-900">{title}</h2>
        {headerActions && (
          <div className="flex flex-wrap items-center gap-2">
            {headerActions}
          </div>
        )}
      </div>
      {content}
    </div>
  );
}
