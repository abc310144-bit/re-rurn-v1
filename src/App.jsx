import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { itemGroupA, itemGroupB, itemGroupC } from './mockData';
import Sidebar from './components/Sidebar';
import OrderContentPage from './components/OrderContentPage';
import SpecialDeliveryPage from './components/SpecialDeliveryPage';
import ChannelDeliveryPage from './components/ChannelDeliveryPage';
import OnlineDeliveryPage from './components/OnlineDeliveryPage';
import ReturnManagementPage from './components/ReturnManagementPage';
import ReturnCreatePage from './components/ReturnCreatePage';
import ReturnDetailPage from './components/ReturnDetailPage';
import DetailModals from './components/DetailModals';
import { parseAppRoute, navigateApp } from './appRouting';
import { openReturnCreateTab } from './returnNavigation';

const INITIAL_ROUTE = parseAppRoute();

export default function App() {
  const [activePage, setActivePage] = useState(INITIAL_ROUTE.page);
  const [returnView, setReturnView] = useState(INITIAL_ROUTE.returnView || 'list');
  const [returnDraftId, setReturnDraftId] = useState(INITIAL_ROUTE.draftId || null);
  const [returnDetailId, setReturnDetailId] = useState(INITIAL_ROUTE.returnId || null);

  const [orders] = useState([
    {
      id: 'UM0001735881',
      status: '收到訂單',
      time: '2026-07-06 10:58:48',
      amount: 6715,
      name: '吳啓瑞',
      phone: '0925251028',
      tier: '黑卡',
      items: itemGroupA,
      shippingMethod: '7-11, 275901 正果門市 新北市三重區中正北路122號124號1樓',
      deliveryNo: '70V05375639',
      shipmentNo: '05375639 (UTC1779410)',
      remark: ''
    },
    {
      id: 'UM0001735880',
      status: '收到訂單',
      time: '2026-07-06 10:50:48',
      amount: 17460,
      name: '陳聖永',
      phone: '0926163637',
      tier: '黑卡',
      items: itemGroupB,
      shippingMethod: '全家, 319208 永和門市 新北市永和區永和路二段50號1樓',
      deliveryNo: '70V05375640',
      shipmentNo: '05375640 (UTC1779411)',
      remark: '請盡速出貨，謝謝'
    },
    {
      id: 'UM0001735879',
      status: '收到訂單',
      time: '2026-07-06 10:46:08',
      amount: 8345,
      name: '蔣年年',
      phone: '0937736693',
      tier: '黑卡',
      items: itemGroupC,
      shippingMethod: '7-11, 275901 正果門市 新北市三重區中正北路122號124號1樓',
      deliveryNo: '70V05375641',
      shipmentNo: '05375641 (UTC1779412)',
      remark: ''
    }
  ]);

  const [view, setView] = useState('list');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const [specialDeliveries] = useState([
    { id: 'URS0000006572', warehouse: '藍田倉庫', recipient: 'Avery CHIAO', auditStatus: '審核通過', orderStatus: '已拋單/待處理', reason: '行銷推廣', estDate: '2026-07-06', actualDate: 'N/A', totalItems: '38', cost: '6715', creator: 'vita.du', createTime: '2026-07-06 12:24', items: itemGroupA },
    { id: 'URS0000006571', warehouse: '藍田倉庫', recipient: '', auditStatus: '待審核', orderStatus: '待申請', reason: '行銷推廣', estDate: '2026-07-06', actualDate: 'N/A', totalItems: '36', cost: '17460', creator: 'james.zheng', createTime: '2026-07-06 12:18', items: itemGroupB },
    { id: 'UTCS0000006570', warehouse: '黑貓倉庫', recipient: '', auditStatus: '審核通過', orderStatus: '已拋單/待處理', reason: '退倉', estDate: '2026-07-06', actualDate: 'N/A', totalItems: '43', cost: '8345', creator: 'quenna.teng', createTime: '2026-07-06 11:09', items: itemGroupC }
  ]);

  const [sdFilterOpen, setSdFilterOpen] = useState(true);
  const [sdSelectedDelivery, setSdSelectedDelivery] = useState(null);
  const [sdCreateModal, setSdCreateModal] = useState(false);
  const [sdFilters, setSdFilters] = useState({
    orderId: '', sku: '', orderStatus: '請選擇', warehouse: '請選擇',
    reason: '請選擇', auditStatus: '請選擇', estStart: '', estEnd: '', actStart: '', actEnd: ''
  });
  const [sdAppliedFilters, setSdAppliedFilters] = useState({ ...sdFilters });

  const [channelOrders] = useState([
    { id: '9195', orderId: 'VN00009195', auditStatus: '待審核', channel: '實體-寶雅', orderStatus: '待拋單', applicant: 'misha.huang', createTime: '2026-07-07 11:51:43', warehouseTime: '', actualTime: '', phone: '0912345678', items: itemGroupA },
    { id: '9194', orderId: 'VN00009194', auditStatus: '待審核', channel: '實體-寶雅', orderStatus: '待拋單', applicant: 'misha.huang', createTime: '2026-07-07 11:38:24', warehouseTime: '', actualTime: '', phone: '0912345678', items: itemGroupB },
    { id: '9190', orderId: 'VN00009190', auditStatus: '待審核', channel: '實體-全聯', orderStatus: '待拋單', applicant: 'misha.huang', createTime: '2026-07-07 10:34:02', warehouseTime: '', actualTime: '', phone: '0912345678', items: itemGroupC },
    { id: '9189', orderId: 'VN00009189', auditStatus: '待審核', channel: '跨境- Cool Cool Trading (International) Limited', orderStatus: '待拋單', applicant: 'vita.du', createTime: '2026-07-07 10:33:13', warehouseTime: '', actualTime: '', phone: '0987654321', items: itemGroupA },
    { id: '9186', orderId: 'VN00009186', auditStatus: '待審核', channel: '實體-寶雅', orderStatus: '待拋單', applicant: 'misha.huang', createTime: '2026-07-07 10:25:56', warehouseTime: '', actualTime: '', phone: '0912345678', items: itemGroupB },
    { id: '9184', orderId: 'VN00009184', auditStatus: '待審核', channel: '實體-寶雅', orderStatus: '待拋單', applicant: 'misha.huang', createTime: '2026-07-07 10:18:49', warehouseTime: '', actualTime: '', phone: '0912345678', items: itemGroupC },
    { id: '9155', orderId: 'VN00009155', auditStatus: '待審核', channel: '實體-迪卡儂', orderStatus: '訂單取消RVN00009155', applicant: 'henry.huang', createTime: '2026-07-02 18:08:19', warehouseTime: '2026-07-02 18:13:05', actualTime: '', phone: '0955555555', items: itemGroupA },
    { id: '9148', orderId: 'VN00009148', auditStatus: '待審核', channel: '經銷商-絢綻國際企業社', orderStatus: '待拋單', applicant: 'john.pan', createTime: '2026-07-02 11:47:34', warehouseTime: '', actualTime: '', phone: '0966666666', items: itemGroupB },
    { id: '9143', orderId: 'VN00009143', auditStatus: '待審核', channel: '經銷商-學生營養股份有限公司', orderStatus: '待拋單', applicant: '王奕婷', createTime: '2026-07-01 18:59:32', warehouseTime: '', actualTime: '', phone: '0977777777', items: itemGroupC }
  ]);

  const [coFilterOpen, setCoFilterOpen] = useState(true);
  const [coFilters, setCoFilters] = useState({
    id: '', orderId: '', channel: '請選擇', orderStatus: '請選擇',
    applicant: '', returnStatus: '請選擇', returnId: ''
  });
  const [coAppliedFilters, setCoAppliedFilters] = useState({ ...coFilters });

  const [onlineOrders] = useState([
    { id: 'OL9220', recipient: '', estQty: 38, estDate: '2026-07-07', actQty: 38, actTime: '2026-07-07', creator: '', createTime: '2026-07-07 15:24:08', submitTime: '', orderStatus: '已出貨', phone: '0911222333', items: itemGroupA },
    { id: 'OL9219', recipient: '', estQty: 36, estDate: '2026-07-07', actQty: 36, actTime: '2026-07-07', creator: 'miffy.jhong', createTime: '2026-07-07 12:05:37', submitTime: '2026-07-07 12:07:42', orderStatus: '已出貨', phone: '0922333444', items: itemGroupB },
    { id: 'OL9218', recipient: '', estQty: 43, estDate: '2026-07-07', actQty: 43, actTime: '2026-07-07', creator: '', createTime: '2026-07-07 15:21:51', submitTime: '', orderStatus: '已出貨', phone: '0933444555', items: itemGroupC },
    { id: 'OL9217', recipient: '', estQty: 38, estDate: '2026-07-07', actQty: 2, actTime: '2026-07-07', creator: '', createTime: '2026-07-07 15:20:36', submitTime: '', orderStatus: '已出貨', phone: '0944555666', items: itemGroupA },
    { id: 'OL9216', recipient: '', estQty: 36, estDate: '2026-07-07', actQty: 3, actTime: '2026-07-07', creator: '', createTime: '2026-07-07 15:19:32', submitTime: '', orderStatus: '已出貨', phone: '0955666777', items: itemGroupB },
    { id: 'OL9215', recipient: '', estQty: 43, estDate: '2026-07-07', actQty: 6, actTime: '2026-07-07', creator: '', createTime: '2026-07-07 15:18:04', submitTime: '', orderStatus: '已出貨', phone: '0966777888', items: itemGroupC },
  ]);

  const [onlineFilterOpen, setOnlineFilterOpen] = useState(true);
  const [onlineFilters, setOnlineFilters] = useState({
    creator: '', estDate: '', returnStatus: '請選擇', returnId: ''
  });
  const [onlineAppliedFilters, setOnlineAppliedFilters] = useState({ ...onlineFilters });

  const [expandedMenus, setExpandedMenus] = useState({
    platform: false,
    common: INITIAL_ROUTE.page === 'return_management',
    shipping: true,
    channel_shipping: true,
    finance: false,
    listing: false,
    marketing: false,
    product: false,
    vendor: false,
    inventory: false,
    member: false,
    order: false
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const syncRoute = () => {
      const route = parseAppRoute();
      setActivePage(route.page);
      setReturnView(route.returnView || 'list');
      setReturnDraftId(route.draftId || null);
      setReturnDetailId(route.returnId || null);
      if (route.page === 'return_management') {
        setExpandedMenus((prev) => ({ ...prev, common: true }));
      }
      if (route.page === 'order_content') {
        setView('list');
      }
    };

    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const toggleMenu = (menuKey) => {
    setExpandedMenus((prev) => ({ ...prev, [menuKey]: !prev[menuKey] }));
  };

  const handleNavigatePage = (page) => {
    if (page === 'order_content') {
      setView('list');
    }
    navigateApp({ page, returnView: 'list' });
  };

  const openReturnPage = (record, source) => {
    openReturnCreateTab(record, source);
  };

  const [searchId, setSearchId] = useState('');
  const [statusFilter, setStatusFilter] = useState('全部');
  const [tierFilter, setTierFilter] = useState('全部');

  const filteredOrders = orders.filter((order) => {
    const matchId = order.id.toLowerCase().includes(searchId.toLowerCase()) || order.name.includes(searchId);
    const matchStatus = statusFilter === '全部' || order.status === statusFilter;
    const matchTier = tierFilter === '全部' || order.tier === tierFilter;
    return matchId && matchStatus && matchTier;
  });

  const filteredSpecialDeliveries = specialDeliveries.filter((item) => {
    if (sdAppliedFilters.orderId && !item.id.toLowerCase().includes(sdAppliedFilters.orderId.toLowerCase())) return false;
    if (sdAppliedFilters.orderStatus !== '請選擇' && item.orderStatus !== sdAppliedFilters.orderStatus) return false;
    if (sdAppliedFilters.warehouse !== '請選擇' && item.warehouse !== sdAppliedFilters.warehouse) return false;
    if (sdAppliedFilters.reason !== '請選擇' && item.reason !== sdAppliedFilters.reason) return false;
    if (sdAppliedFilters.auditStatus !== '請選擇' && item.auditStatus !== sdAppliedFilters.auditStatus) return false;
    return true;
  });

  const filteredChannelOrders = channelOrders.filter((item) => {
    if (coAppliedFilters.id && !item.id.includes(coAppliedFilters.id)) return false;
    if (coAppliedFilters.orderId && !item.orderId.toLowerCase().includes(coAppliedFilters.orderId.toLowerCase())) return false;
    if (coAppliedFilters.channel !== '請選擇' && item.channel !== coAppliedFilters.channel) return false;
    if (coAppliedFilters.orderStatus !== '請選擇' && item.orderStatus !== coAppliedFilters.orderStatus) return false;
    if (coAppliedFilters.applicant && !item.applicant.toLowerCase().includes(coAppliedFilters.applicant.toLowerCase())) return false;
    if (coAppliedFilters.returnStatus !== '請選擇') {
      const isReturned = item.orderStatus === '已退貨';
      if (coAppliedFilters.returnStatus === '已退貨' && !isReturned) return false;
      if (coAppliedFilters.returnStatus === '未退貨' && isReturned) return false;
    }
    return true;
  });

  const filteredOnlineOrders = onlineOrders.filter((item) => {
    if (onlineAppliedFilters.creator && !item.creator.toLowerCase().includes(onlineAppliedFilters.creator.toLowerCase())) return false;
    if (onlineAppliedFilters.estDate && item.estDate !== onlineAppliedFilters.estDate) return false;
    if (onlineAppliedFilters.returnStatus !== '請選擇') {
      const isReturned = item.orderStatus === '已退貨';
      if (onlineAppliedFilters.returnStatus === '已退貨' && !isReturned) return false;
      if (onlineAppliedFilters.returnStatus === '未退貨' && isReturned) return false;
    }
    return true;
  });

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setView('detail');
  };

  const handleApplyOnlineFilters = () => setOnlineAppliedFilters({ ...onlineFilters });
  const handleClearOnlineFilters = () => {
    const cleared = { creator: '', estDate: '', returnStatus: '請選擇', returnId: '' };
    setOnlineFilters(cleared);
    setOnlineAppliedFilters(cleared);
  };

  const handleApplyCoFilters = () => setCoAppliedFilters({ ...coFilters });
  const handleClearCoFilters = () => {
    const cleared = {
      id: '', orderId: '', channel: '請選擇', orderStatus: '請選擇',
      applicant: '', returnStatus: '請選擇', returnId: ''
    };
    setCoFilters(cleared);
    setCoAppliedFilters(cleared);
  };

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#f5f7fa] flex flex-col font-sans text-gray-700 antialiased selection:bg-blue-500 selection:text-white">
      <header className="h-14 bg-[#001529] flex items-center px-4 md:px-6 shrink-0 shadow-md z-30 safe-top">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden text-white p-1.5 -ml-1 mr-2 rounded hover:bg-white/10"
          aria-label="開啟選單"
        >
          <Menu size={22} />
        </button>
        <div
          className="text-white text-lg sm:text-xl font-bold tracking-wider cursor-pointer truncate"
          onClick={() => handleNavigatePage('online_delivery_order')}
        >
          UrMart
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden min-h-0">
        <Sidebar
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          activePage={activePage}
          view={view}
          expandedMenus={expandedMenus}
          toggleMenu={toggleMenu}
          setActivePage={handleNavigatePage}
          setView={setView}
        />

        <main className="flex-1 min-w-0 overflow-auto p-3 sm:p-4 md:p-6">
          {activePage === 'order_content' && (
            <OrderContentPage
              view={view}
              setView={setView}
              filterOpen={filterOpen}
              setFilterOpen={setFilterOpen}
              filteredOrders={filteredOrders}
              selectedOrder={selectedOrder}
              handleViewDetails={handleViewDetails}
              openReturnPage={(record) => openReturnPage(record, 'order_content')}
            />
          )}
          {activePage === 'special_delivery' && (
            <SpecialDeliveryPage
              filteredSpecialDeliveries={filteredSpecialDeliveries}
              setSdCreateModal={setSdCreateModal}
              sdFilterOpen={sdFilterOpen}
              setSdFilterOpen={setSdFilterOpen}
              setSdSelectedDelivery={setSdSelectedDelivery}
            />
          )}
          {activePage === 'channel_delivery_order' && (
            <ChannelDeliveryPage
              coFilterOpen={coFilterOpen}
              setCoFilterOpen={setCoFilterOpen}
              coFilters={coFilters}
              setCoFilters={setCoFilters}
              handleClearCoFilters={handleClearCoFilters}
              handleApplyCoFilters={handleApplyCoFilters}
              filteredChannelOrders={filteredChannelOrders}
              openReturnPage={(record) => openReturnPage(record, 'channel_delivery')}
            />
          )}
          {activePage === 'online_delivery_order' && (
            <OnlineDeliveryPage
              onlineFilterOpen={onlineFilterOpen}
              setOnlineFilterOpen={setOnlineFilterOpen}
              onlineFilters={onlineFilters}
              setOnlineFilters={setOnlineFilters}
              handleClearOnlineFilters={handleClearOnlineFilters}
              handleApplyOnlineFilters={handleApplyOnlineFilters}
              filteredOnlineOrders={filteredOnlineOrders}
              openReturnPage={(record) => openReturnPage(record, 'online_delivery')}
            />
          )}
          {activePage === 'return_management' && returnView === 'list' && (
            <ReturnManagementPage />
          )}
          {activePage === 'return_management' && returnView === 'create' && (
            <ReturnCreatePage draftId={returnDraftId} />
          )}
          {activePage === 'return_management' && returnView === 'detail' && (
            <ReturnDetailPage returnId={returnDetailId} />
          )}
        </main>
      </div>

      <DetailModals
        sdSelectedDelivery={sdSelectedDelivery}
        setSdSelectedDelivery={setSdSelectedDelivery}
        sdCreateModal={sdCreateModal}
        setSdCreateModal={setSdCreateModal}
        openSpecialReturnPage={(record) => openReturnPage(record, 'special_delivery')}
      />
    </div>
  );
}
