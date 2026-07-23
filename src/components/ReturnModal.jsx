import { useState, useEffect } from 'react';
import { X, AlertCircle, Trash2, ChevronDown } from 'lucide-react';
import ReturnModalDispatchSection from './ReturnModalDispatchSection';
import TaiwanAddressField from './TaiwanAddressField';
import { getOrderLineKeys } from '../productLineUtils';
import { syncSenderAddressFromReturn } from '../dispatchDefaults';

const DEFAULT_RETURN_REASONS = [
  '瑕疵品',
  '效期問題',
  '客人個人因素',
  '出貨缺件',
  '價格因素',
  '重複訂購',
  '迴轉過高',
  '下架/停售',
];

export default function ReturnModal({
  returnOrder, returnForm, setReturnForm, formErrors, setFormErrors,
  skuSearchInput, setSkuSearchInput, selectedSearchSKUs, setSelectedSearchSKUs,
  appliedSearchSKUs, setAppliedSearchSKUs, showDropdown, setShowDropdown,
  onClose, onConfirm, enableAutoDispatch = false, layout = 'modal'
}) {
  const [returnReasonOptions, setReturnReasonOptions] = useState(DEFAULT_RETURN_REASONS);
  const [showReasonDropdown, setShowReasonDropdown] = useState(false);
  const [productTab, setProductTab] = useState('return');

  useEffect(() => {
    setProductTab('return');
  }, [returnOrder]);

  const orderLineKeys = getOrderLineKeys(returnOrder.items || []);
  const actualOrderProducts = returnForm.products.filter(p => orderLineKeys.has(p.lineKey));
  const returnTabProducts = actualOrderProducts.filter(p => p.checked);
  const noReturnTabProducts = actualOrderProducts.filter(p => !p.checked);
  const currentTabProducts = productTab === 'return' ? returnTabProducts : noReturnTabProducts;
  const displayedProducts = appliedSearchSKUs.length > 0
    ? currentTabProducts.filter(p => appliedSearchSKUs.includes(p.productId))
    : currentTabProducts;
  const allDisplayedChecked = productTab === 'return'
    && displayedProducts.length > 0
    && displayedProducts.every(p => p.checked);

  const toggleSelectAll = () => {
    const targetChecked = productTab === 'return' ? !allDisplayedChecked : true;
    const updatedProducts = returnForm.products.map(p => {
      const isDisplayed = displayedProducts.some(dp => dp.lineKey === p.lineKey);
      if (!isDisplayed) return p;
      return {
        ...p,
        checked: targetChecked,
        quantity: targetChecked && p.quantity === 0 ? 1 : p.quantity
      };
    });
    setReturnForm({ ...returnForm, products: updatedProducts });
  };

  const updateProductChecked = (lineKey, checked) => {
    const updatedProducts = returnForm.products.map(p => {
      if (p.lineKey !== lineKey) return p;
      return {
        ...p,
        checked,
        quantity: checked && p.quantity === 0 ? 1 : p.quantity
      };
    });
    setReturnForm({ ...returnForm, products: updatedProducts });
  };

  const handleReturnAddressChange = (addr) => {
    let next = { ...returnForm, returnAddress: addr };
    if (returnForm.needsDispatch === true) {
      next = syncSenderAddressFromReturn(next);
    }
    setReturnForm(next);
    clearFieldError('returnAddress');
  };

  const clearFieldError = (...keys) => {
    const next = { ...formErrors };
    let changed = false;
    keys.forEach((key) => {
      if (next[key]) {
        delete next[key];
        changed = true;
      }
    });
    if (changed) setFormErrors(next);
  };

  const fieldBorderClass = (key) => (formErrors[key] ? 'border-red-500 bg-red-50/20' : 'border-gray-300');

  const handleAddCustomReason = () => {
    const custom = window.prompt('請輸入自訂退貨原因');
    if (!custom?.trim()) return;
    const trimmed = custom.trim();
    if (!returnReasonOptions.includes(trimmed)) {
      setReturnReasonOptions((prev) => [...prev, trimmed]);
    }
    setReturnForm({ ...returnForm, returnReason: trimmed });
    clearFieldError('returnReason');
  };

  const handleRemoveReason = (reason, e) => {
    e.stopPropagation();
    if (returnReasonOptions.length <= 1) {
      window.alert('至少需保留一個退貨原因選項');
      return;
    }
    setReturnReasonOptions((prev) => prev.filter((item) => item !== reason));
    if (returnForm.returnReason === reason) {
      setReturnForm({ ...returnForm, returnReason: '' });
    }
    clearFieldError('returnReason');
  };

  const formBody = (
    <>
        <div className="flex-1 min-h-0 overflow-y-auto">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-semibold text-gray-500">退貨通路/平台</span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold bg-blue-50 text-[#1890ff] border border-blue-100">
                {returnForm.returnChannel}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 text-gray-700">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">原始訂單單號</label>
                <input type="text" value={returnForm.originalOrderId} disabled className="w-full border border-gray-200 bg-gray-50 text-gray-400 rounded px-3 py-1.5 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">退件人 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={returnForm.returnName}
                  onChange={(e) => {
                    setReturnForm({ ...returnForm, returnName: e.target.value });
                    clearFieldError('returnName');
                  }}
                  className={`w-full border rounded px-3 py-1.5 focus:outline-none focus:border-[#1890ff] ${fieldBorderClass('returnName')}`}
                  placeholder="請輸入退件人"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">退件人電話</label>
                <input
                  type="text"
                  value={returnForm.returnPhone}
                  onChange={(e) => setReturnForm({ ...returnForm, returnPhone: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-[#1890ff]"
                  placeholder="請輸入退件人電話"
                />
              </div>
              <div className="md:col-span-2">
                <TaiwanAddressField
                  label="退件人地址"
                  value={returnForm.returnAddress}
                  onChange={handleReturnAddressChange}
                  hasError={Boolean(formErrors.returnAddress)}
                  onClearError={() => clearFieldError('returnAddress')}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 text-gray-700 mt-3 sm:mt-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">退貨件數</label>
                <input
                  type="number"
                  min="1"
                  value={returnForm.returnQuantity}
                  onChange={(e) => setReturnForm({ ...returnForm, returnQuantity: parseInt(e.target.value, 10) || 1 })}
                  className="w-full border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-[#1890ff]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">退貨類型 <span className="text-red-500">*</span></label>
                <select
                  value={returnForm.needsStockIn}
                  onChange={(e) => {
                    setReturnForm({ ...returnForm, needsStockIn: e.target.value });
                    clearFieldError('needsStockIn');
                  }}
                  className={`w-full border rounded px-3 py-1.5 focus:outline-none focus:border-[#1890ff] bg-white ${fieldBorderClass('needsStockIn')}`}
                >
                  <option value="">請選擇</option>
                  <option value="入庫">入庫</option>
                  <option value="報廢">報廢</option>
                </select>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-gray-500">退貨原因 <span className="text-red-500">*</span></label>
                  <button
                    type="button"
                    onClick={handleAddCustomReason}
                    className="text-xs text-[#1890ff] hover:underline font-medium"
                  >
                    + 自訂選項
                  </button>
                </div>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowReasonDropdown((open) => !open)}
                    className={`w-full border rounded px-3 py-1.5 text-left focus:outline-none focus:border-[#1890ff] bg-white flex items-center justify-between gap-2 ${fieldBorderClass('returnReason')}`}
                  >
                    <span className={returnForm.returnReason ? 'text-gray-700' : 'text-gray-400'}>
                      {returnForm.returnReason || '請選擇'}
                    </span>
                    <ChevronDown size={16} className="text-gray-400 shrink-0" />
                  </button>
                  {showReasonDropdown && (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded shadow-lg z-[60] max-h-48 overflow-y-auto">
                      {returnReasonOptions.map((reason) => (
                        <div
                          key={reason}
                          className={`flex items-center justify-between gap-2 px-3 py-2 hover:bg-gray-50 ${returnForm.returnReason === reason ? 'bg-blue-50/50' : ''}`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setReturnForm({ ...returnForm, returnReason: reason });
                              clearFieldError('returnReason');
                              setShowReasonDropdown(false);
                            }}
                            className="flex-1 text-left text-sm text-gray-700 truncate"
                          >
                            {reason}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleRemoveReason(reason, e)}
                            className="p-1 text-gray-400 hover:text-red-500 shrink-0 cursor-pointer"
                            title="刪除選項"
                            aria-label={`刪除 ${reason}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-3 sm:mt-4">
              <label className="block text-xs font-semibold text-gray-500 mb-1">備註</label>
              <textarea
                value={returnForm.remark}
                onChange={(e) => setReturnForm({ ...returnForm, remark: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 h-16 resize-none focus:outline-none focus:border-[#1890ff]"
                placeholder="退貨相關事項備註說明..."
              />
            </div>
          </div>

          <div className="px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex gap-2 mb-3 relative shrink-0">
              <div className="flex-1 flex flex-wrap items-center gap-1.5 border border-gray-300 rounded px-2.5 py-1.5 min-h-[38px] bg-white focus-within:border-[#1890ff] focus-within:ring-1 focus-within:ring-[#1890ff] relative">
                {selectedSearchSKUs.map(sku => (
                  <span key={sku} className="inline-flex items-center gap-1 bg-blue-50 text-[#1890ff] text-xs px-2 py-0.5 rounded border border-blue-100 font-medium">
                    {sku}
                    <button type="button" onClick={() => setSelectedSearchSKUs(selectedSearchSKUs.filter(item => item !== sku))} className="hover:text-blue-700 font-bold shrink-0 cursor-pointer">
                      <X size={12} />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={skuSearchInput}
                  onChange={(e) => { setSkuSearchInput(e.target.value); setShowDropdown(true); }}
                  onFocus={() => setShowDropdown(true)}
                  className="flex-1 min-w-[120px] outline-none text-xs bg-transparent"
                  placeholder={selectedSearchSKUs.length === 0 ? '請輸入 SKU 品號進行模糊查詢...' : ''}
                />
                {showDropdown && skuSearchInput && (
                  <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded shadow-lg max-h-40 overflow-y-auto z-[60]">
                    {currentTabProducts
                      .filter(p => p.productId.includes(skuSearchInput) && !selectedSearchSKUs.includes(p.productId))
                      .map(p => (
                        <div
                          key={p.lineKey}
                          onClick={() => {
                            setSelectedSearchSKUs([...selectedSearchSKUs, p.productId]);
                            setSkuSearchInput('');
                            setShowDropdown(false);
                          }}
                          className="px-3 py-2 text-xs hover:bg-gray-100 cursor-pointer flex justify-between items-center gap-2"
                        >
                          <span className="font-semibold text-gray-800 shrink-0">[{p.productId}]</span>
                          <span className="text-gray-500 truncate">{p.productName}{p.expiryBatchNo ? ` · ${p.expiryBatchNo}` : ''}</span>
                        </div>
                      ))}
                    {currentTabProducts.filter(p => p.productId.includes(skuSearchInput) && !selectedSearchSKUs.includes(p.productId)).length === 0 && (
                      <div className="px-3 py-2 text-xs text-gray-400 text-center">無匹配的 SKU</div>
                    )}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setAppliedSearchSKUs(selectedSearchSKUs)}
                className="px-4 sm:px-5 py-2 bg-[#1890ff] text-white rounded text-sm hover:bg-blue-600 transition-colors font-medium shrink-0 cursor-pointer"
              >
                查詢
              </button>
            </div>

            <div className="flex border-b border-gray-200 mb-3">
              <button
                type="button"
                onClick={() => {
                  setProductTab('return');
                  setAppliedSearchSKUs([]);
                  setSelectedSearchSKUs([]);
                  setSkuSearchInput('');
                }}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
                  productTab === 'return'
                    ? 'border-[#1890ff] text-[#1890ff]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                已選擇退貨
                <span className={`inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded text-xs font-semibold ${
                  productTab === 'return' ? 'bg-[#1890ff] text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {returnTabProducts.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setProductTab('noReturn');
                  setAppliedSearchSKUs([]);
                  setSelectedSearchSKUs([]);
                  setSkuSearchInput('');
                }}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
                  productTab === 'noReturn'
                    ? 'border-[#1890ff] text-[#1890ff]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                不退貨商品
                <span className={`inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded text-xs font-semibold ${
                  productTab === 'noReturn' ? 'bg-[#1890ff] text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {noReturnTabProducts.length}
                </span>
              </button>
            </div>

            <div className="flex flex-col bg-gray-50 rounded-md border border-gray-200 shadow-inner max-h-[min(40vh,320px)] overflow-hidden">
              <div className="grid grid-cols-[auto_minmax(0,1fr)_minmax(120px,28%)_auto] items-center gap-3 sm:gap-4 p-3 bg-gray-100/80 border-b border-gray-200 select-none shrink-0">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={productTab === 'return' ? allDisplayedChecked : false}
                    onChange={toggleSelectAll}
                    disabled={displayedProducts.length === 0}
                    className="w-4 h-4 text-[#1890ff] border-gray-300 rounded focus:ring-[#1890ff] focus:ring-offset-0 cursor-pointer disabled:cursor-not-allowed"
                  />
                  <span className="text-xs font-semibold text-gray-700">全選 / 取消全選</span>
                </div>
                <span className="text-xs font-semibold text-gray-500 hidden sm:block">商品</span>
                <span className="text-xs font-semibold text-gray-500">效期批號</span>
                <div className="flex items-center justify-end gap-2">
                  <span className="text-xs font-semibold text-gray-500 hidden sm:inline">退貨數量</span>
                  <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap">顯示 {displayedProducts.length} 筆</span>
                </div>
              </div>
              <div className="divide-y divide-gray-200 overflow-y-auto flex-1 min-h-0">
                {displayedProducts.length > 0 ? (
                  displayedProducts.map((row) => {
                    const origIndex = returnForm.products.findIndex(p => p.lineKey === row.lineKey);
                    const isReturnTab = productTab === 'return';
                    return (
                      <div key={row.lineKey} className="grid grid-cols-[auto_minmax(0,1fr)_minmax(120px,28%)_auto] items-center p-3 gap-3 sm:gap-4 hover:bg-gray-100/50 transition-colors bg-white">
                        <input
                          type="checkbox"
                          checked={row.checked}
                          onChange={(e) => updateProductChecked(row.lineKey, e.target.checked)}
                          className="w-4 h-4 text-[#1890ff] border-gray-300 rounded focus:ring-[#1890ff] focus:ring-offset-0 cursor-pointer shrink-0"
                        />
                        <span className={`text-xs truncate select-none min-w-0 ${row.checked ? 'text-gray-900 font-semibold' : 'text-gray-400'}`}>
                          [{row.productId}] {row.productName}
                        </span>
                        <span className={`text-xs truncate select-none ${row.checked ? 'text-gray-700' : 'text-gray-400'}`}>
                          {row.expiryBatchNo || '—'}
                        </span>
                        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 justify-end">
                          <input
                            type="number"
                            min="1"
                            max={row.maxQty || 1}
                            disabled={!isReturnTab || !row.checked}
                            value={row.quantity}
                            onChange={(e) => {
                              const updated = [...returnForm.products];
                              const maxQty = updated[origIndex].maxQty || updated[origIndex].quantity || 1;
                              let nextQty = parseInt(e.target.value, 10);
                              if (Number.isNaN(nextQty)) nextQty = 0;
                              if (nextQty > maxQty) nextQty = maxQty;
                              if (nextQty < 0) nextQty = 0;
                              updated[origIndex].quantity = nextQty;
                              setReturnForm({ ...returnForm, products: updated });
                            }}
                            onBlur={(e) => {
                              const updated = [...returnForm.products];
                              const maxQty = updated[origIndex].maxQty || updated[origIndex].quantity || 1;
                              let nextQty = parseInt(e.target.value, 10);
                              if (Number.isNaN(nextQty) || nextQty < 1) nextQty = 1;
                              if (nextQty > maxQty) nextQty = maxQty;
                              if (updated[origIndex].quantity !== nextQty) {
                                updated[origIndex].quantity = nextQty;
                                setReturnForm({ ...returnForm, products: updated });
                              }
                            }}
                            className="w-14 sm:w-16 border border-gray-300 rounded px-1.5 py-0.5 text-center text-xs focus:outline-none focus:border-[#1890ff] disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                          />
                          <span className="text-xs text-gray-400 whitespace-nowrap">/ 原始 {row.maxQty || 1}</span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-gray-400 text-sm bg-white">
                    {productTab === 'return' ? '目前無已選擇退貨商品' : '目前無不退貨商品'}
                  </div>
                )}
              </div>
            </div>
          </div>

          {enableAutoDispatch && (
            <ReturnModalDispatchSection
              returnForm={returnForm}
              setReturnForm={setReturnForm}
              formErrors={formErrors}
              clearFieldError={clearFieldError}
              fieldBorderClass={fieldBorderClass}
            />
          )}
        </div>

        <div className="px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 flex justify-end gap-3 border-t border-gray-100 shrink-0">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded hover:bg-gray-50 cursor-pointer">取消</button>
          <button onClick={onConfirm} className="px-4 py-2 text-sm font-medium text-white bg-[#1890ff] hover:bg-blue-600 rounded cursor-pointer">確認</button>
        </div>
    </>
  );

  const titleBar = (
    <div className="bg-[#001529] px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between text-white shrink-0">
      <div className="flex items-center gap-2 min-w-0">
        <AlertCircle size={20} className="text-red-400 shrink-0" />
        <h3 id="return-modal-title" className="font-bold text-base sm:text-lg truncate">退貨申請與設定</h3>
      </div>
      {layout === 'modal' && (
        <button onClick={onClose} className="text-gray-300 hover:text-white transition-colors shrink-0 ml-2">
          <X size={20} />
        </button>
      )}
    </div>
  );

  const panelClass = layout === 'page'
    ? 'bg-white rounded-lg shadow-sm w-full border border-gray-200 text-sm flex flex-col'
    : 'bg-white rounded-lg shadow-xl w-full max-w-4xl border border-gray-200 text-sm flex flex-col max-h-[min(92dvh,920px)]';

  const panel = (
    <div
      className={panelClass}
      role={layout === 'modal' ? 'dialog' : undefined}
      aria-modal={layout === 'modal' ? 'true' : undefined}
      aria-labelledby="return-modal-title"
    >
      {titleBar}
      {formBody}
    </div>
  );

  if (layout === 'page') {
    return <div className="animate-fadeIn">{panel}</div>;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 sm:p-4 z-50 animate-fadeIn">
      {panel}
    </div>
  );
}
