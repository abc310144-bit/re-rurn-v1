import { ChevronDown, ChevronUp } from 'lucide-react';

export function SidebarNav({
  activePage, view, expandedMenus, toggleMenu, setActivePage, setView, onNavigate
}) {
  const go = (action) => {
    action();
    onNavigate?.();
  };

  return (
    <nav className="py-2">
      <div>
        <div
          onClick={() => toggleMenu('platform')}
          className={`flex items-center justify-between px-4 py-3 hover:bg-gray-50 cursor-pointer font-medium ${
            activePage === 'order_content' ? 'text-[#1890ff]' : 'text-gray-600'
          }`}
        >
          <span>平台</span>
          {expandedMenus.platform ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
        {expandedMenus.platform && (
          <div className="bg-white">
            <div className="pl-8 pr-4 py-2.5 hover:text-[#1890ff] cursor-pointer text-sm text-gray-600">首頁/全站Dashboard</div>
            <div className="pl-8 pr-4 py-2.5 hover:text-[#1890ff] cursor-pointer text-sm text-gray-600">銷售統計表</div>
            <div className="pl-8 pr-4 py-2.5 hover:text-[#1890ff] cursor-pointer text-sm text-gray-600">活動成效表</div>
            <div className="pl-8 pr-4 py-2.5 hover:text-[#1890ff] cursor-pointer text-sm text-gray-600">會員 Cohort 分析表</div>
            <div className="pl-8 pr-4 py-2.5 hover:text-[#1890ff] cursor-pointer text-sm text-gray-600">黑卡會員分析表</div>
            <div>
              <div
                onClick={() => toggleMenu('order')}
                className="pl-6 pr-4 py-2.5 flex items-center justify-between hover:bg-gray-50/50 cursor-pointer text-sm text-gray-600"
              >
                <span>訂單</span>
                {expandedMenus.order ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </div>
              {expandedMenus.order && (
                <div className="bg-gray-50/50">
                  <div
                    onClick={() => go(() => { setActivePage('order_content'); setView('list'); })}
                    className={`pl-10 pr-4 py-3 text-sm font-medium cursor-pointer ${
                      activePage === 'order_content' && view === 'list'
                        ? 'bg-[#e6f7ff] border-l-4 border-[#1890ff] text-[#1890ff]'
                        : 'hover:text-[#1890ff] text-gray-600'
                    }`}
                  >
                    訂單內容
                  </div>
                  <div className="pl-10 pr-4 py-3 hover:text-[#1890ff] cursor-pointer text-sm text-gray-600">補退貨</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div>
        <div
          onClick={() => toggleMenu('common')}
          className={`flex items-center justify-between px-4 py-3 hover:bg-gray-50 cursor-pointer font-medium ${
            activePage === 'special_delivery' || activePage === 'return_management' ? 'text-[#1890ff]' : 'text-gray-600'
          }`}
        >
          <span>共用功能</span>
          {expandedMenus.common ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
        {expandedMenus.common && (
          <div className="bg-white text-sm">
            <div className="pl-8 pr-4 py-2.5 hover:text-[#1890ff] cursor-pointer text-gray-600">報關</div>
            <div
              onClick={() => go(() => setActivePage('special_delivery'))}
              className={`pl-8 pr-4 py-2.5 text-sm font-medium cursor-pointer transition-colors ${
                activePage === 'special_delivery'
                  ? 'bg-[#e6f7ff] border-l-4 border-[#1890ff] text-[#1890ff]'
                  : 'hover:text-[#1890ff] text-gray-600'
              }`}
            >
              特例出貨
            </div>
            <div className="pl-8 pr-4 py-2.5 hover:text-[#1890ff] cursor-pointer text-gray-600">成本回壓</div>
            <div
              onClick={() => go(() => setActivePage('return_management'))}
              className={`pl-8 pr-4 py-2.5 text-sm font-medium cursor-pointer transition-colors ${
                activePage === 'return_management'
                  ? 'bg-[#e6f7ff] border-l-4 border-[#1890ff] text-[#1890ff]'
                  : 'hover:text-[#1890ff] text-gray-600'
              }`}
            >
              退貨管理
            </div>
            <div className="pl-8 pr-4 py-2.5 hover:text-[#1890ff] cursor-pointer text-gray-600">調撥出貨</div>
            <div className="pl-8 pr-4 py-2.5 hover:text-[#1890ff] cursor-pointer text-gray-600">月結帳單</div>
            <div className="pl-8 pr-4 py-2.5 hover:text-[#1890ff] cursor-pointer text-gray-600">倉庫帳差調整</div>
          </div>
        )}
      </div>

      <div>
        <div
          onClick={() => toggleMenu('shipping')}
          className={`flex items-center justify-between px-4 py-3 hover:bg-gray-50 cursor-pointer font-medium text-sm ${
            activePage === 'channel_delivery_order' || activePage === 'online_delivery_order' ? 'text-[#1890ff]' : 'text-gray-600'
          }`}
        >
          <span>品運</span>
          {expandedMenus.shipping ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
        {expandedMenus.shipping && (
          <div className="bg-white text-sm">
            <div className="pl-8 pr-4 py-2.5 text-gray-600 hover:text-[#1890ff] cursor-pointer">商品</div>
            <div className="pl-8 pr-4 py-2.5 text-gray-600 hover:text-[#1890ff] cursor-pointer">庫存效期</div>
            <div className="pl-8 pr-4 py-2.5 text-gray-600 hover:text-[#1890ff] cursor-pointer">進倉</div>
            <div>
              <div
                onClick={() => toggleMenu('channel_shipping')}
                className="pl-8 pr-4 py-2.5 flex items-center justify-between hover:bg-gray-50/50 cursor-pointer text-gray-600"
              >
                <span>通路出貨</span>
                {expandedMenus.channel_shipping ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </div>
              {expandedMenus.channel_shipping && (
                <div className="bg-gray-50/50 text-xs">
                  <div className="pl-12 pr-4 py-2.5 text-gray-500 hover:text-[#1890ff] cursor-pointer">通路/經銷商</div>
                  <div className="pl-12 pr-4 py-2.5 text-gray-500 hover:text-[#1890ff] cursor-pointer">通路商品列表</div>
                  <div
                    onClick={() => go(() => setActivePage('channel_delivery_order'))}
                    className={`pl-12 pr-4 py-2.5 font-medium cursor-pointer transition-colors ${
                      activePage === 'channel_delivery_order'
                        ? 'bg-[#e6f7ff] border-l-4 border-[#1890ff] text-[#1890ff]'
                        : 'hover:text-[#1890ff] text-gray-500'
                    }`}
                  >
                    出貨訂單管理
                  </div>
                  <div
                    onClick={() => go(() => setActivePage('online_delivery_order'))}
                    className={`pl-12 pr-4 py-2.5 font-medium cursor-pointer transition-colors ${
                      activePage === 'online_delivery_order'
                        ? 'bg-[#e6f7ff] border-l-4 border-[#1890ff] text-[#1890ff]'
                        : 'hover:text-[#1890ff] text-gray-500'
                    }`}
                  >
                    線上出貨訂單
                  </div>
                </div>
              )}
            </div>
            <div className="pl-8 pr-4 py-2.5 text-gray-600 hover:text-[#1890ff] cursor-pointer">製造商</div>
            <div className="pl-8 pr-4 py-2.5 text-gray-600 hover:text-[#1890ff] cursor-pointer">商品加工</div>
            <div className="pl-8 pr-4 py-2.5 text-gray-600 hover:text-[#1890ff] cursor-pointer">採購單</div>
          </div>
        )}
      </div>

      <div>
        <div
          onClick={() => toggleMenu('finance')}
          className="flex items-center justify-between px-4 py-3 hover:bg-[#fafafa] cursor-pointer text-gray-600 font-medium text-sm"
        >
          <span>財務</span>
          {expandedMenus.finance ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
      </div>
    </nav>
  );
}

export default function Sidebar(props) {
  const { mobileOpen, onCloseMobile, ...navProps } = props;

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside className="hidden md:block w-64 bg-white border-r border-[#f0f0f0] overflow-y-auto shrink-0 select-none">
        <SidebarNav {...navProps} />
      </aside>

      <aside
        className={`fixed top-14 left-0 bottom-0 w-[min(85vw,280px)] bg-white border-r border-[#f0f0f0] overflow-y-auto z-50 select-none transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!mobileOpen}
      >
        <SidebarNav {...navProps} onNavigate={onCloseMobile} />
      </aside>
    </>
  );
}
