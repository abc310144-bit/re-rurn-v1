import { useState } from 'react';
import { Plus, SlidersHorizontal, Calendar, EyeOff } from 'lucide-react';
import ShippingOrderDetailView from './ShippingOrderDetailView';

export default function OnlineDeliveryPage({
  onlineFilterOpen, setOnlineFilterOpen, onlineFilters, setOnlineFilters,
  handleClearOnlineFilters, handleApplyOnlineFilters, filteredOnlineOrders,
  openReturnPage,
}) {
  const [view, setView] = useState('list');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleView = (item) => {
    setSelectedOrder(item);
    setView('detail');
  };

  if (view === 'detail' && selectedOrder) {
    return (
      <div className="animate-fadeIn">
        <ShippingOrderDetailView
          order={selectedOrder}
          variant="online"
          onReturn={() => openReturnPage(selectedOrder)}
        />
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-5">
        <button type="button" className="flex items-center gap-1.5 bg-[#1890ff] text-white px-4 py-2 rounded text-sm hover:bg-blue-600 transition-colors shadow-sm font-medium cursor-default">
          <Plus size={16} />
          <span>新增出貨單</span>
        </button>
        <button
          onClick={() => setOnlineFilterOpen(!onlineFilterOpen)}
          className="flex items-center gap-1.5 border border-gray-300 text-gray-600 px-4 py-2 rounded bg-white hover:bg-gray-50 transition-colors text-sm font-medium cursor-pointer"
        >
          <SlidersHorizontal size={14} />
          <span>篩選</span>
        </button>
        <button type="button" className="p-2 border border-gray-300 rounded bg-white text-gray-500 cursor-default">
          <EyeOff size={14} />
        </button>
      </div>

      {onlineFilterOpen && (
        <div className="bg-white p-5 rounded border border-gray-200 shadow-sm mb-6 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4 text-sm text-gray-700">
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">建立人員</label>
              <input
                type="text"
                value={onlineFilters.creator}
                onChange={(e) => setOnlineFilters({ ...onlineFilters, creator: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-[#1890ff]"
                placeholder="請輸入建立人員"
              />
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">預計出貨日</label>
              <div className="relative">
                <input
                  type="text"
                  value={onlineFilters.estDate}
                  onChange={(e) => setOnlineFilters({ ...onlineFilters, estDate: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-1.5 pl-8 text-sm focus:outline-none focus:border-[#1890ff]"
                  placeholder="YYYY-MM-DD"
                />
                <Calendar size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
              </div>
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">退貨狀態</label>
              <select
                value={onlineFilters.returnStatus}
                onChange={(e) => setOnlineFilters({ ...onlineFilters, returnStatus: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm bg-white focus:outline-none"
              >
                <option value="請選擇">請選擇</option>
                <option value="已退貨">已退貨</option>
                <option value="未退貨">未退貨</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">退貨單號</label>
              <input
                type="text"
                value={onlineFilters.returnId}
                onChange={(e) => setOnlineFilters({ ...onlineFilters, returnId: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-[#1890ff]"
                placeholder="請輸入退貨單號"
              />
            </div>
            <div className="md:col-span-3 flex items-center justify-end gap-3 pt-2">
              <button
                onClick={handleClearOnlineFilters}
                className="px-4 py-1.5 text-sm border border-gray-300 rounded bg-white text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                清除篩選條件
              </button>
              <button
                onClick={handleApplyOnlineFilters}
                className="px-5 py-1.5 text-sm bg-[#1890ff] text-white rounded hover:bg-blue-600 transition-colors cursor-pointer font-medium"
              >
                套用
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-gray-500 mb-3.5">
        <div></div>
        <div className="flex items-center gap-2">
          <span>總共 22,350 筆，每頁顯示</span>
          <select className="border border-gray-300 rounded px-1 py-0.5 bg-white text-xs">
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <span>筆</span>
        </div>
      </div>

      <div className="bg-white border border-[#f0f0f0] rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs min-w-[1250px]">
          <thead>
            <tr className="bg-[#fafafa] border-b border-gray-200 text-gray-600">
              <th className="p-3 font-semibold">收件人</th>
              <th className="p-3 font-semibold">預計出貨總數量(pcs)</th>
              <th className="p-3 font-semibold">預計出貨日</th>
              <th className="p-3 font-semibold">實際出貨總數量(pcs)</th>
              <th className="p-3 font-semibold">實際出貨時間</th>
              <th className="p-3 font-semibold">建立人員</th>
              <th className="p-3 font-semibold">建立時間</th>
              <th className="p-3 font-semibold">提交時間</th>
              <th className="p-3 font-semibold text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-700">
            {filteredOnlineOrders.length > 0 ? (
              filteredOnlineOrders.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-3">{item.recipient || 'N/A'}</td>
                  <td className="p-3">{item.estQty}</td>
                  <td className="p-3">{item.estDate || 'N/A'}</td>
                  <td className="p-3">{item.actQty}</td>
                  <td className="p-3">{item.actTime || 'N/A'}</td>
                  <td className="p-3 text-gray-600">{item.creator || 'N/A'}</td>
                  <td className="p-3 text-gray-400">{item.createTime}</td>
                  <td className="p-3 text-gray-400">{item.submitTime || 'N/A'}</td>
                  <td className="p-3 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button type="button" className="text-[#1890ff] font-medium cursor-default">編輯</button>
                      <button type="button" className="text-[#1890ff] font-medium cursor-default">作廢</button>
                      <button
                        onClick={() => handleView(item)}
                        className="text-[#1890ff] hover:text-blue-700 font-medium cursor-pointer"
                      >
                        檢視
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="p-10 text-center text-gray-400 text-sm bg-white">
                  查無匹配的線上出貨資料
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
