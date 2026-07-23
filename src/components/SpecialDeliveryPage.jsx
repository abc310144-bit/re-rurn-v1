import { Plus, SlidersHorizontal } from 'lucide-react';

export default function SpecialDeliveryPage({
  filteredSpecialDeliveries, setSdCreateModal, sdFilterOpen, setSdFilterOpen,
  setSdSelectedDelivery,
}) {
  return (
    <div className="animate-fadeIn">
      <div className="flex items-center gap-3 mb-5">
        <button type="button" onClick={() => setSdCreateModal(true)} className="flex items-center gap-1.5 bg-[#1890ff] text-white px-4 py-2 rounded text-sm shadow-sm font-medium">
          <Plus size={16} />
          <span>新增出貨單</span>
        </button>
        <button onClick={() => setSdFilterOpen(!sdFilterOpen)} className="flex items-center gap-1.5 border text-gray-600 px-4 py-2 rounded bg-white text-sm font-medium">
          <SlidersHorizontal size={14} />
          <span>篩選</span>
        </button>
      </div>
      <div className="bg-white border rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs min-w-[1250px]">
          <thead>
            <tr className="bg-[#fafafa] border-b text-gray-600">
              <th className="p-3">訂單編號</th>
              <th className="p-3">出庫倉庫</th>
              <th className="p-3">收件人</th>
              <th className="p-3">審核狀態</th>
              <th className="p-3">訂單狀態</th>
              <th className="p-3">出貨緣由</th>
              <th className="p-3">預期拋單日期</th>
              <th className="p-3">實際出貨時間</th>
              <th className="p-3 text-center">出貨商品總數</th>
              <th className="p-3 text-right">總成本</th>
              <th className="p-3">建立人員</th>
              <th className="p-3">建立時間</th>
              <th className="p-3 text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredSpecialDeliveries.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50/50 border-b">
                <td className="p-3 font-medium text-gray-800">{item.id}</td>
                <td className="p-3">{item.warehouse}</td>
                <td className="p-3">{item.recipient || 'N/A'}</td>
                <td className="p-3">{item.auditStatus}</td>
                <td className="p-3">{item.orderStatus}</td>
                <td className="p-3">{item.reason}</td>
                <td className="p-3">{item.estDate}</td>
                <td className="p-3">{item.actualDate}</td>
                <td className="p-3 text-center">{item.totalItems}</td>
                <td className="p-3 text-right font-medium">${item.cost !== 'N/A' ? item.cost : 'N/A'}</td>
                <td className="p-3 text-gray-500">{item.creator}</td>
                <td className="p-3 text-gray-400">{item.createTime}</td>
                <td className="p-3 text-center">
                  <button onClick={() => setSdSelectedDelivery(item)} className="text-[#1890ff] font-medium hover:underline">檢視</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
