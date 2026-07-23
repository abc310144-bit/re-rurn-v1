import { X } from 'lucide-react';

const returnBtnClass =
  'px-4 py-1.5 border border-gray-300 rounded bg-white text-sm text-[#1890ff] font-medium hover:bg-[#e6f7ff] transition-colors';

export default function DetailModals({
  sdSelectedDelivery, setSdSelectedDelivery,
  sdCreateModal, setSdCreateModal,
  openSpecialReturnPage,
}) {
  return (
    <>
      {sdSelectedDelivery && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg overflow-hidden border border-gray-200 text-sm">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-lg text-gray-800">特例出貨單詳情</h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    openSpecialReturnPage(sdSelectedDelivery);
                    setSdSelectedDelivery(null);
                  }}
                  className={returnBtnClass}
                >
                  退貨
                </button>
                <button onClick={() => setSdSelectedDelivery(null)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4 text-gray-700">
              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-gray-100">
                <div>
                  <span className="block text-xs text-gray-400 mb-0.5">出貨單號</span>
                  <span className="font-bold text-gray-800">{sdSelectedDelivery.id}</span>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3 border-t border-gray-100">
              <button onClick={() => setSdSelectedDelivery(null)} className="px-4 py-2 text-sm text-gray-600 bg-white border rounded font-medium">關閉</button>
            </div>
          </div>
        </div>
      )}

      {sdCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden text-sm">
            <div className="bg-[#001529] px-6 py-4 flex items-center justify-between text-white">
              <h3 className="font-bold text-lg">新增特例出貨單</h3>
              <button onClick={() => setSdCreateModal(false)} className="text-gray-300 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              setSdCreateModal(false);
            }} className="p-6 space-y-4 text-gray-700">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">出庫倉庫</label>
                <select name="warehouse" className="w-full border border-gray-300 rounded px-3 py-1.5 bg-white">
                  <option value="藍田倉庫">藍田倉庫</option>
                  <option value="黑貓倉庫">黑貓倉庫</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">出貨緣由</label>
                <select name="reason" className="w-full border border-gray-300 rounded px-3 py-1.5 bg-white">
                  <option value="行銷推廣">行銷推廣</option>
                  <option value="退倉">退倉</option>
                  <option value="退貨">退貨</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">收件人名稱</label>
                <input type="text" name="recipient" className="w-full border border-gray-300 rounded px-3 py-1.5 focus:outline-none" placeholder="請輸入收件人姓名" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">出貨商品總數</label>
                  <input type="number" name="totalItems" min="1" defaultValue="1" className="w-full border border-gray-300 rounded px-3 py-1.5 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">總成本</label>
                  <input type="text" name="cost" defaultValue="150.00" className="w-full border border-gray-300 rounded px-3 py-1.5 focus:outline-none" />
                </div>
              </div>
              <div className="px-6 py-4 bg-gray-50 -mx-6 -mb-6 flex justify-end gap-3 border-t border-gray-100">
                <button type="button" onClick={() => setSdCreateModal(false)} className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded hover:bg-gray-50">取消</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-[#1890ff] hover:bg-blue-600 rounded">建立出貨單</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
