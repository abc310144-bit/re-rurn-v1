import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, Calendar, Info, ChevronDown } from 'lucide-react';
import { navigateApp } from '../appRouting';
import { getAllReturnRecords } from '../returnStorage';
import { getReturnOrderStatus, RETURN_ORDER_STATUSES } from '../returnStatus';

const EMPTY_FILTERS = {
  returnId: '',
  originalOrderId: '',
  returnStatus: '請選擇',
  channel: '請選擇',
  sku: '',
  warehouse: '請選擇',
  returnType: '請選擇',
  creator: '請選擇',
  createStart: '',
  createEnd: '',
  stockInStart: '',
  stockInEnd: '',
  showNoStockInTime: false,
};

function DateRangeField({ start, end, onStart, onEnd }) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative flex-1">
        <input
          type="text"
          value={start}
          onChange={(e) => onStart(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-1.5 pr-8 text-sm focus:outline-none focus:border-[#1890ff]"
          placeholder="開始日期"
        />
        <Calendar size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
      <span className="text-gray-400 shrink-0">-</span>
      <div className="relative flex-1">
        <input
          type="text"
          value={end}
          onChange={(e) => onEnd(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-1.5 pr-8 text-sm focus:outline-none focus:border-[#1890ff]"
          placeholder="結束日期"
        />
        <Calendar size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}

function filterReturnRecords(records, filters) {
  return records.filter((item) => {
    if (filters.returnId && !item.returnId?.includes(filters.returnId.trim())) return false;
    if (filters.originalOrderId && !item.originalOrderId?.includes(filters.originalOrderId.trim())) return false;
    if (filters.returnStatus !== '請選擇' && getReturnOrderStatus(item) !== filters.returnStatus) return false;
    if (filters.channel !== '請選擇' && item.channel !== filters.channel) return false;
    if (filters.warehouse !== '請選擇' && item.warehouse !== filters.warehouse) return false;
    if (filters.returnType !== '請選擇' && item.returnType !== filters.returnType) return false;
    if (filters.creator !== '請選擇' && item.creator !== filters.creator) return false;
    if (filters.showNoStockInTime && item.stockInTime) return false;
    return true;
  });
}

export default function ReturnManagementPage() {
  const [filterOpen, setFilterOpen] = useState(true);
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS });
  const [appliedFilters, setAppliedFilters] = useState({ ...EMPTY_FILTERS });
  const [records, setRecords] = useState(() => getAllReturnRecords());

  const filteredRecords = useMemo(
    () => filterReturnRecords(records, appliedFilters),
    [records, appliedFilters]
  );

  useEffect(() => {
    const refresh = () => setRecords(getAllReturnRecords());
    window.addEventListener('urmart-return-records-changed', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('urmart-return-records-changed', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center gap-3 mb-5">
        <button type="button" className="bg-[#1890ff] text-white px-4 py-2 rounded text-sm shadow-sm font-medium cursor-default">
          匯入退貨單
        </button>
        <button
          type="button"
          onClick={() => setFilterOpen(!filterOpen)}
          className="flex items-center gap-1.5 border border-gray-300 text-gray-600 px-4 py-2 rounded bg-white text-sm font-medium"
        >
          <SlidersHorizontal size={14} />
          <span>篩選</span>
        </button>
      </div>

      {filterOpen && (
        <div className="bg-white p-5 rounded border border-gray-200 shadow-sm mb-6 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4 text-sm text-gray-700">
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">退貨單號</label>
              <input
                type="text"
                value={filters.returnId}
                onChange={(e) => setFilters({ ...filters, returnId: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-[#1890ff]"
                placeholder="請輸入退貨單號"
              />
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">原始訂單單號</label>
              <input
                type="text"
                value={filters.originalOrderId}
                onChange={(e) => setFilters({ ...filters, originalOrderId: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-[#1890ff]"
                placeholder="請輸入原始訂單單號"
              />
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">狀態</label>
              <select
                value={filters.returnStatus}
                onChange={(e) => setFilters({ ...filters, returnStatus: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm bg-white focus:outline-none focus:border-[#1890ff]"
              >
                <option value="請選擇">請選擇</option>
                {RETURN_ORDER_STATUSES.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">通路/平台</label>
              <select
                value={filters.channel}
                onChange={(e) => setFilters({ ...filters, channel: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm bg-white focus:outline-none focus:border-[#1890ff]"
              >
                <option value="請選擇">請選擇</option>
                <option value="UrMart 線上">UrMart 線上</option>
                <option value="實體-寶雅">實體-寶雅</option>
                <option value="實體-迪卡儂">實體-迪卡儂</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">SKU | 品號</label>
              <input
                type="text"
                value={filters.sku}
                onChange={(e) => setFilters({ ...filters, sku: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-[#1890ff]"
                placeholder="請輸入 SKU 品號"
              />
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">入庫倉庫</label>
              <select
                value={filters.warehouse}
                onChange={(e) => setFilters({ ...filters, warehouse: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm bg-white focus:outline-none focus:border-[#1890ff]"
              >
                <option value="請選擇">請選擇</option>
                <option value="果貿">果貿</option>
                <option value="藍田">藍田</option>
                <option value="藍田海外">藍田海外</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">退貨類型</label>
              <select
                value={filters.returnType}
                onChange={(e) => setFilters({ ...filters, returnType: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm bg-white focus:outline-none focus:border-[#1890ff]"
              >
                <option value="請選擇">請選擇</option>
                <option value="入庫">入庫</option>
                <option value="報廢">報廢</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">建立人員</label>
              <select
                value={filters.creator}
                onChange={(e) => setFilters({ ...filters, creator: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm bg-white focus:outline-none focus:border-[#1890ff]"
              >
                <option value="請選擇">請選擇</option>
                <option value="pi09569">pi09569</option>
                <option value="henry.huang">henry.huang</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">建立時間</label>
              <DateRangeField
                start={filters.createStart}
                end={filters.createEnd}
                onStart={(v) => setFilters({ ...filters, createStart: v })}
                onEnd={(v) => setFilters({ ...filters, createEnd: v })}
              />
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1.5">實際入庫時間</label>
              <DateRangeField
                start={filters.stockInStart}
                end={filters.stockInEnd}
                onStart={(v) => setFilters({ ...filters, stockInStart: v })}
                onEnd={(v) => setFilters({ ...filters, stockInEnd: v })}
              />
            </div>
          </div>

          <label className="flex items-center gap-2 mt-4 text-sm text-gray-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={filters.showNoStockInTime}
              onChange={(e) => setFilters({ ...filters, showNoStockInTime: e.target.checked })}
              className="w-4 h-4 text-[#1890ff] border-gray-300 rounded focus:ring-[#1890ff]"
            />
            顯示未有實際入庫時間的退貨單
          </label>

          <div className="flex items-center justify-end gap-3 pt-4 mt-2">
            <button
              type="button"
              onClick={() => {
                setFilters({ ...EMPTY_FILTERS });
                setAppliedFilters({ ...EMPTY_FILTERS });
              }}
              className="px-4 py-1.5 text-sm border border-gray-300 rounded bg-white text-gray-600"
            >
              清除篩選條件
            </button>
            <button
              type="button"
              onClick={() => setAppliedFilters({ ...filters })}
              className="px-5 py-1.5 text-sm bg-[#1890ff] text-white rounded font-medium hover:bg-blue-600"
            >
              套用
            </button>
          </div>
        </div>
      )}

      <div className="bg-white border border-[#f0f0f0] rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs min-w-[1500px]">
          <thead>
            <tr className="bg-[#fafafa] border-b text-gray-600">
              <th className="p-3 font-semibold whitespace-nowrap">編號</th>
              <th className="p-3 font-semibold whitespace-nowrap">通路/平台</th>
              <th className="p-3 font-semibold whitespace-nowrap">
                <span className="inline-flex items-center gap-1">
                  退貨類型
                  <Info size={12} className="text-[#1890ff]" />
                </span>
              </th>
              <th className="p-3 font-semibold whitespace-nowrap">入庫倉庫</th>
              <th className="p-3 font-semibold whitespace-nowrap">退貨單號</th>
              <th className="p-3 font-semibold whitespace-nowrap">原始訂單單號</th>
              <th className="p-3 font-semibold whitespace-nowrap">狀態</th>
              <th className="p-3 font-semibold whitespace-nowrap">建立人</th>
              <th className="p-3 font-semibold whitespace-nowrap text-center">實際退貨總數</th>
              <th className="p-3 font-semibold whitespace-nowrap text-center">預計退貨總數</th>
              <th className="p-3 font-semibold whitespace-nowrap">
                <span className="inline-flex items-center gap-1">
                  建立時間
                  <ChevronDown size={12} className="text-gray-400" />
                </span>
              </th>
              <th className="p-3 font-semibold whitespace-nowrap">建立人員</th>
              <th className="p-3 font-semibold whitespace-nowrap">實際入庫時間</th>
              <th className="p-3 font-semibold whitespace-nowrap text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/50 border-b border-[#f0f0f0]">
                <td className="p-3 text-gray-700">{item.id}</td>
                <td className="p-3 text-gray-700">{item.channel}</td>
                <td className="p-3 text-gray-700">{item.returnType}</td>
                <td className="p-3 text-gray-700">{item.warehouse}</td>
                <td className="p-3 font-medium text-gray-800">{item.returnId}</td>
                <td className="p-3 text-gray-700">{item.originalOrderId}</td>
                <td className="p-3 text-gray-700">{getReturnOrderStatus(item)}</td>
                <td className="p-3 text-gray-700">{item.creatorShort || ''}</td>
                <td className="p-3 text-center text-gray-700">{item.actualQty}</td>
                <td className="p-3 text-center text-gray-700">{item.expectedQty}</td>
                <td className="p-3 text-gray-700">{item.createDate}</td>
                <td className="p-3 text-gray-700">{item.creator}</td>
                <td className="p-3 text-gray-700">{item.stockInTime}</td>
                <td className="p-3 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigateApp({ page: 'return_management', returnView: 'detail', returnId: item.id })}
                      className="text-[#1890ff] font-medium hover:underline"
                    >
                      檢視
                    </button>
                    <button type="button" className="text-[#1890ff] font-medium cursor-default">作廢</button>
                    <button type="button" className="text-[#1890ff] font-medium cursor-default">回壓發票</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-4 text-xs text-gray-500">
        <span>共 {filteredRecords.length} 筆，每頁顯示 20 筆</span>
        <div className="flex items-center gap-1">
          <button type="button" className="px-2.5 py-1 border border-gray-300 rounded bg-white text-gray-400 cursor-default">&lt;</button>
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              type="button"
              className={`min-w-[28px] px-2 py-1 border rounded cursor-default ${
                page === 1
                  ? 'border-[#1890ff] bg-[#1890ff] text-white'
                  : 'border-gray-300 bg-white text-gray-600'
              }`}
            >
              {page}
            </button>
          ))}
          <span className="px-1 text-gray-400">...</span>
          <button type="button" className="min-w-[28px] px-2 py-1 border border-gray-300 rounded bg-white text-gray-600 cursor-default">81</button>
          <button type="button" className="px-2.5 py-1 border border-gray-300 rounded bg-white text-gray-600 cursor-default">&gt;</button>
        </div>
      </div>
    </div>
  );
}
