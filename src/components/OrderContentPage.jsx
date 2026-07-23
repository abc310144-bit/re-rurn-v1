import { useState } from 'react';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';

export default function OrderContentPage({
  view, setView, filterOpen, setFilterOpen, filteredOrders,
  selectedOrder, handleViewDetails, openReturnPage
}) {
  const [detailTab, setDetailTab] = useState('subOrder');

  if (view === 'list') {
    return (
      <div className="animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 border border-[#1890ff] text-[#1890ff] px-4 py-1.5 rounded bg-white hover:bg-[#e6f7ff] transition-colors text-sm shadow-sm"
          >
            <SlidersHorizontal size={14} />
            <span>篩選</span>
          </button>
          <div className="text-gray-500 text-sm">
            <span>總共 1,609,039 筆，每頁顯示 20 筆</span>
          </div>
        </div>
        <div className="bg-white border border-[#f0f0f0] rounded shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-[#fafafa] border-b border-[#f0f0f0]">
                <th className="px-4 py-3 font-semibold text-sm text-gray-600">訂單編號</th>
                <th className="px-4 py-3 font-semibold text-sm text-gray-600">訂單狀態</th>
                <th className="px-4 py-3 font-semibold text-sm text-gray-600">訂購時間</th>
                <th className="px-4 py-3 font-semibold text-sm text-gray-600">主訂單總金額</th>
                <th className="px-4 py-3 font-semibold text-sm text-gray-600">會員名稱</th>
                <th className="px-4 py-3 font-semibold text-sm text-gray-600">會員電話</th>
                <th className="px-4 py-3 font-semibold text-sm text-gray-600">會員資格</th>
                <th className="px-4 py-3 font-semibold text-sm text-gray-600 text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f0]">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="px-4 py-4.5 text-sm font-medium text-gray-800">{order.id}</td>
                  <td className="px-4 py-4.5 text-sm text-gray-700">{order.status}</td>
                  <td className="px-4 py-4.5 text-sm text-gray-500">{order.time}</td>
                  <td className="px-4 py-4.5 text-sm font-semibold text-gray-800">${order.amount}</td>
                  <td className="px-4 py-4.5 text-sm text-gray-700">{order.name}</td>
                  <td className="px-4 py-4.5 text-sm text-gray-500">{order.phone}</td>
                  <td className="px-4 py-4.5 text-sm text-gray-700">{order.tier}</td>
                  <td className="px-4 py-4.5 text-sm text-center">
                    <button onClick={() => handleViewDetails(order)} className="text-[#1890ff] font-medium hover:underline">檢視</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  const disabledBtnClass = 'px-4 py-1.5 border border-gray-200 rounded bg-gray-50 text-sm text-gray-300 font-medium cursor-not-allowed';
  const activeBtnClass = 'px-4 py-1.5 border border-gray-300 rounded bg-white text-sm text-gray-700 font-medium hover:bg-gray-50';
  const returnBtnClass =
    'px-4 py-1.5 border border-gray-300 rounded bg-white text-sm text-[#1890ff] font-medium hover:bg-[#e6f7ff] transition-colors';

  return (
    <div className="bg-white rounded border border-[#f0f0f0] shadow-sm animate-fadeIn flex flex-col min-h-0">
      <div className="px-5 py-4 border-b border-[#f0f0f0] flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-800">訂單檢視</h2>
        <button
          type="button"
          onClick={() => openReturnPage(selectedOrder)}
          className={returnBtnClass}
        >
          退貨
        </button>
      </div>

      {/* 主訂單 / 子訂單 Tab */}
      <div className="flex items-center gap-6 px-5 pt-4 border-b border-[#f0f0f0]">
        <button
          type="button"
          onClick={() => setDetailTab('mainOrder')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
            detailTab === 'mainOrder'
              ? 'border-[#1890ff] text-[#1890ff]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          主訂單內容
        </button>
        <button
          type="button"
          onClick={() => setDetailTab('subOrder')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
            detailTab === 'subOrder'
              ? 'border-[#1890ff] text-[#1890ff]'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          子訂單內容
        </button>
      </div>

      {detailTab === 'subOrder' ? (
        <>
          {/* 倉庫出貨操作列 */}
          <div className="px-5 py-4 border-b border-[#f0f0f0]">
            <div className="text-sm font-semibold text-gray-700 mb-3">倉庫出貨</div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className={activeBtnClass}>重挑單</button>
              <button type="button" className={activeBtnClass}>割單</button>
              <button type="button" className={disabledBtnClass} disabled>拒收</button>
              <button type="button" className={disabledBtnClass} disabled>已取件</button>
            </div>
          </div>

          {/* 訂單金額摘要 */}
          <div className="px-5 py-3 bg-[#fafafa] border-b border-[#f0f0f0] text-sm text-gray-700 flex flex-wrap items-center gap-x-8 gap-y-1">
            <span>商品金額: <strong className="font-semibold text-gray-800">${selectedOrder.amount}</strong></span>
            <span>運費: <strong className="font-semibold text-gray-800">$0</strong></span>
            <span>總金額: <strong className="font-semibold text-gray-800">${selectedOrder.amount}</strong></span>
            <span className="text-gray-500">備註: {selectedOrder.remark || ''}</span>
          </div>

          {/* 商品表格 — 可捲動 */}
          <div className="px-5 py-4 flex-1 min-h-0">
            <div className="border border-[#f0f0f0] rounded overflow-auto max-h-[min(50vh,420px)]">
              <table className="w-full text-left text-xs text-gray-600 min-w-[900px]">
                <thead className="bg-[#fafafa] border-b border-[#f0f0f0] text-gray-700 sticky top-0 z-10">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold whitespace-nowrap">銷售頁名稱</th>
                    <th className="px-3 py-2.5 font-semibold whitespace-nowrap">方案名稱</th>
                    <th className="px-3 py-2.5 font-semibold text-center whitespace-nowrap">訂購數量</th>
                    <th className="px-3 py-2.5 font-semibold text-center whitespace-nowrap">已取消數量</th>
                    <th className="px-3 py-2.5 font-semibold text-center whitespace-nowrap">已退貨數量</th>
                    <th className="px-3 py-2.5 font-semibold whitespace-nowrap">效期批號</th>
                    <th className="px-3 py-2.5 font-semibold whitespace-nowrap">選項內容</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0f0f0] bg-white">
                  {selectedOrder.items && selectedOrder.items.map((item, index) => (
                    <tr key={`${item.productId}-${item.expiryBatchNo || index}`} className="hover:bg-gray-50/50">
                      <td className="px-3 py-2.5 text-[#1890ff] underline cursor-pointer whitespace-nowrap max-w-[220px] truncate">
                        [{item.productId}] {item.productName}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">{item.planName}</td>
                      <td className="px-3 py-2.5 text-center">{item.orderQty}</td>
                      <td className="px-3 py-2.5 text-center text-gray-400">{item.cancelQty ?? 0}</td>
                      <td className="px-3 py-2.5 text-center text-gray-400">{item.returnQty ?? 0}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap text-gray-600">{item.expiryBatchNo || '—'}</td>
                      <td className="px-3 py-2.5 text-gray-500 max-w-[200px] truncate" title={item.optionContent}>
                        {item.optionContent}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 寄送資訊 */}
          <div className="px-5 py-4 border-t border-[#f0f0f0] mt-auto">
            <div className="text-sm font-semibold text-gray-700 mb-4">寄送資訊</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-600">
              <div className="space-y-3">
                <div>
                  <span className="text-gray-400">收件人：</span>
                  <span className="text-gray-800">{selectedOrder.name}</span>
                </div>
                <div>
                  <span className="text-gray-400">配送單號：</span>
                  <span className="text-gray-800">{selectedOrder.deliveryNo || 'N/A'}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-gray-400">收件電話：</span>
                  <span className="text-gray-800">{selectedOrder.phone}</span>
                </div>
                <div>
                  <span className="text-gray-400">出貨單號：</span>
                  <span className="text-gray-800">{selectedOrder.shipmentNo || 'N/A'}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-gray-400">運送方式：</span>
                  <span className="text-gray-800">{selectedOrder.shippingMethod}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-gray-400">歷史紀錄：</span>
                  <span className="text-gray-800">{selectedOrder.status} {selectedOrder.time}</span>
                  <ChevronDown size={14} className="text-gray-400 shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* 主訂單內容 Tab */
        <div className="p-5 text-sm text-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div><span className="text-gray-400">訂單編號：</span><span className="font-medium">{selectedOrder.id}</span></div>
            <div><span className="text-gray-400">訂單狀態：</span><span>{selectedOrder.status}</span></div>
            <div><span className="text-gray-400">訂購時間：</span><span>{selectedOrder.time}</span></div>
            <div><span className="text-gray-400">會員名稱：</span><span>{selectedOrder.name}</span></div>
            <div><span className="text-gray-400">會員電話：</span><span>{selectedOrder.phone}</span></div>
            <div><span className="text-gray-400">會員資格：</span><span>{selectedOrder.tier}</span></div>
            <div><span className="text-gray-400">主訂單總金額：</span><span className="font-semibold">${selectedOrder.amount}</span></div>
            <div className="md:col-span-2"><span className="text-gray-400">備註：</span><span>{selectedOrder.remark || '—'}</span></div>
          </div>
          <p className="text-gray-400 text-xs">切換至「子訂單內容」可查看商品明細與倉庫出貨操作。</p>
        </div>
      )}
    </div>
  );
}
