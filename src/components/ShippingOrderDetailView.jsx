const ghostBtnClass =
  'px-4 py-1.5 border border-gray-300 rounded bg-white text-sm text-gray-600 font-medium cursor-default';
const primaryBtnClass =
  'px-4 py-1.5 border border-[#1890ff] rounded bg-[#1890ff] text-sm text-white font-medium cursor-default';
const returnBtnClass =
  'px-4 py-1.5 border border-gray-300 rounded bg-white text-sm text-[#1890ff] font-medium hover:bg-[#e6f7ff] transition-colors';

const APPROVAL_LEVELS = ['一階主管', '二階主管', '財務', '執行長'];

function InfoRow({ label, value }) {
  return (
    <div className="flex border-b border-[#f0f0f0] last:border-b-0">
      <div className="w-36 sm:w-44 shrink-0 px-4 py-2.5 bg-[#fafafa] text-xs text-gray-500 border-r border-[#f0f0f0]">
        {label}
      </div>
      <div className="flex-1 px-4 py-2.5 text-sm text-gray-800">{value || '—'}</div>
    </div>
  );
}

function SummaryTable({ title, rows }) {
  return (
    <div className="border border-[#f0f0f0] rounded overflow-hidden">
      <div className="px-4 py-2.5 bg-[#fafafa] border-b border-[#f0f0f0] text-sm font-semibold text-gray-700">
        {title}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs min-w-[640px]">
          <thead>
            <tr className="bg-white border-b border-[#f0f0f0] text-gray-500">
              {rows.map((row) => (
                <th key={row.label} className="px-4 py-2.5 font-medium whitespace-nowrap">
                  {row.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="text-gray-800">
              {rows.map((row) => (
                <td key={row.label} className="px-4 py-3 font-medium whitespace-nowrap">
                  {row.value}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function buildChannelFields(order) {
  return [
    { label: '訂單編號', value: order.orderId },
    { label: '運送方式', value: order.shippingMethod || '新竹貨運' },
    { label: '訂單申請人', value: order.applicant },
    { label: '訂單審核狀態', value: order.auditStatus },
    { label: '合作通路', value: order.channel },
    { label: '訂單狀態', value: order.orderStatus },
    { label: '編號', value: order.id },
    { label: '訂單建立時間', value: order.createTime },
    { label: '拋單時間', value: order.warehouseTime || '—' },
    { label: '實際出貨時間', value: order.actualTime || '—' },
  ];
}

function buildOnlineFields(order) {
  return [
    { label: '出貨單編號', value: order.id },
    { label: '收件人', value: order.recipient || 'N/A' },
    { label: '預計出貨日', value: order.estDate },
    { label: '訂單狀態', value: order.orderStatus },
    { label: '預計出貨總數量', value: order.estQty != null ? `${order.estQty} pcs` : '—' },
    { label: '實際出貨總數量', value: order.actQty != null ? `${order.actQty} pcs` : '—' },
    { label: '建立人員', value: order.creator || 'N/A' },
    { label: '建立時間', value: order.createTime },
    { label: '實際出貨時間', value: order.actTime || '—' },
    { label: '提交時間', value: order.submitTime || '—' },
  ];
}

function buildEstimateSummary(order, variant) {
  const qty = variant === 'channel' ? (order.items?.length ? 38 : 38) : (order.estQty || 0);
  const revenue = variant === 'channel' ? 126 : Math.round(qty * 3.3);
  const cost = variant === 'channel' ? 76 : Math.round(revenue * 0.6);
  const expense = variant === 'channel' ? 16.38 : +(revenue * 0.13).toFixed(2);
  const profit = +(revenue - cost - expense).toFixed(2);
  const margin = revenue > 0 ? `${Math.round((profit / revenue) * 100)}%` : '0%';

  return [
    { label: '預估訂單總營收', value: revenue },
    { label: '預估訂單總成本', value: cost },
    { label: '預估訂單總費用', value: expense },
    { label: '預估訂單毛利', value: profit },
    { label: '預估訂單毛利率', value: margin },
  ];
}

function buildFinalSummary() {
  return [
    { label: '最終訂單總營收', value: 0 },
    { label: '最終訂單總成本', value: 0 },
    { label: '最終訂單總費用', value: 0 },
    { label: '最終訂單毛利', value: 0 },
    { label: '最終訂單毛利率', value: '0%' },
  ];
}

export default function ShippingOrderDetailView({ order, variant = 'channel', onReturn }) {
  const fields = variant === 'channel' ? buildChannelFields(order) : buildOnlineFields(order);
  const leftFields = fields.slice(0, Math.ceil(fields.length / 2));
  const rightFields = fields.slice(Math.ceil(fields.length / 2));

  return (
    <div className="bg-white border border-[#f0f0f0] rounded shadow-sm animate-fadeIn">
      <div className="px-5 py-4 border-b border-[#f0f0f0] flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-800">訂單檢視</h2>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={ghostBtnClass}>審核不通過</button>
          <button type="button" className={ghostBtnClass}>審核通過</button>
          <button type="button" className={primaryBtnClass}>編輯</button>
          <button type="button" className={ghostBtnClass}>作廢</button>
          <button type="button" onClick={onReturn} className={returnBtnClass}>
            退貨
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
          <div className="border border-[#f0f0f0] rounded overflow-hidden">
            {leftFields.map((field) => (
              <InfoRow key={field.label} label={field.label} value={field.value} />
            ))}
          </div>
          <div className="border border-[#f0f0f0] rounded overflow-hidden">
            {rightFields.map((field) => (
              <InfoRow key={field.label} label={field.label} value={field.value} />
            ))}
          </div>
        </div>

        <div className="border border-[#f0f0f0] rounded overflow-hidden mb-5">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[720px]">
              <thead>
                <tr className="bg-[#fafafa] border-b border-[#f0f0f0] text-gray-600">
                  <th className="px-4 py-2.5 font-semibold w-28">審核層級</th>
                  {APPROVAL_LEVELS.map((level) => (
                    <th key={level} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                      {level}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#f0f0f0]">
                  <td className="px-4 py-2.5 bg-[#fafafa] text-gray-500 font-medium">審核狀態</td>
                  {APPROVAL_LEVELS.map((level) => (
                    <td key={level} className="px-4 py-2.5 text-gray-700">
                      {order.auditStatus || '待審核'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-2.5 bg-[#fafafa] text-gray-500 font-medium">審核人員</td>
                  {APPROVAL_LEVELS.map((level) => (
                    <td key={level} className="px-4 py-2.5 text-gray-400">—</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <SummaryTable
            title="預估訂單營收/成本/毛利總覽"
            rows={buildEstimateSummary(order, variant)}
          />
          <SummaryTable
            title="最終訂單營收/成本/毛利總覽"
            rows={buildFinalSummary()}
          />
        </div>
      </div>
    </div>
  );
}
