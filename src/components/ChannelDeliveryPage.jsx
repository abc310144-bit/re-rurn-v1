import { useState } from 'react';
import { Plus, SlidersHorizontal } from 'lucide-react';
import ShippingOrderDetailView from './ShippingOrderDetailView';

export default function ChannelDeliveryPage({
  coFilterOpen, setCoFilterOpen, coFilters, setCoFilters,
  handleClearCoFilters, handleApplyCoFilters, filteredChannelOrders,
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
          variant="channel"
          onReturn={() => openReturnPage(selectedOrder)}
        />
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center gap-3 mb-5">
        <button type="button" className="flex items-center gap-1.5 bg-[#1890ff] text-white px-4 py-2 rounded text-sm shadow-sm font-medium cursor-default">
          <Plus size={16} />
          <span>建立出貨訂單</span>
        </button>
        <button onClick={() => setCoFilterOpen(!coFilterOpen)} className="flex items-center gap-1.5 border border-gray-300 text-gray-600 px-4 py-2 rounded bg-white text-sm font-medium">
          <SlidersHorizontal size={14} />
          <span>篩選</span>
        </button>
        <button type="button" className="flex items-center gap-1.5 border border-gray-300 text-gray-600 px-4 py-2 rounded bg-white text-sm font-medium cursor-default">
          <span>匯出</span>
        </button>
      </div>

      {coFilterOpen && (
        <div className="bg-white p-5 rounded border border-gray-200 shadow-sm mb-6 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4 text-sm text-gray-700">
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">編號</label>
              <input type="text" value={coFilters.id} onChange={(e) => setCoFilters({ ...coFilters, id: e.target.value })} className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm" placeholder="請輸入編號" />
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">訂單編號</label>
              <input type="text" value={coFilters.orderId} onChange={(e) => setCoFilters({ ...coFilters, orderId: e.target.value })} className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm" placeholder="請輸入訂單編號" />
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">合作通路</label>
              <select value={coFilters.channel} onChange={(e) => setCoFilters({ ...coFilters, channel: e.target.value })} className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm bg-white">
                <option value="請選擇">請選擇</option>
                <option value="實體-寶雅">實體-寶雅</option>
                <option value="實體-迪卡儂">實體-迪卡儂</option>
                <option value="經銷商-絢綻國際企業社">經銷商-絢綻國際企業社</option>
                <option value="經銷商-學生營養股份有限公司">經銷商-學生營養股份有限公司</option>
              </select>
            </div>
            <div className="md:col-span-3 flex items-center justify-end gap-3 pt-2">
              <button onClick={handleClearCoFilters} className="px-4 py-1.5 text-sm border rounded bg-white text-gray-600">清除篩選條件</button>
              <button onClick={handleApplyCoFilters} className="px-5 py-1.5 text-sm bg-[#1890ff] text-white rounded font-medium">套用</button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border border-[#f0f0f0] rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs min-w-[1250px]">
          <thead>
            <tr className="bg-[#fafafa] border-b text-gray-600">
              <th className="p-3">編號</th>
              <th className="p-3">訂單編號</th>
              <th className="p-3">審核狀態</th>
              <th className="p-3">合作通路</th>
              <th className="p-3">訂單狀態</th>
              <th className="p-3">訂單申請人</th>
              <th className="p-3">訂單建立時間</th>
              <th className="p-3 text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredChannelOrders.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50/50 border-b">
                <td className="p-3">{item.id}</td>
                <td className="p-3 font-medium text-gray-800">{item.orderId}</td>
                <td className="p-3">{item.auditStatus}</td>
                <td className="p-3">{item.channel}</td>
                <td className="p-3">{item.orderStatus}</td>
                <td className="p-3">{item.applicant}</td>
                <td className="p-3 text-gray-400">{item.createTime}</td>
                <td className="p-3 text-center">
                  <button onClick={() => handleView(item)} className="text-[#1890ff] font-medium hover:underline">檢視</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
