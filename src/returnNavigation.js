import { itemGroupA } from './mockData';
import { createEmptyDispatchSettings } from './dispatchDefaults';
import { createProductLineFromOrderItem } from './productLineUtils';
import { emptyAddress, parseTaiwanAddress } from './taiwanAddressUtils';
import { navigateApp } from './appRouting';
import { saveReturnDraft } from './returnStorage';

export function extractAddressOnly(shippingMethod) {
  if (!shippingMethod) return '';
  const match = shippingMethod.match(/(基隆市|台北市|新北市|桃園市|新竹市|新竹縣|苗栗縣|台中市|彰化縣|南投縣|雲林縣|嘉義市|嘉義縣|台南市|高雄市|屏東縣|宜蘭縣|花蓮縣|台東縣|澎湖縣|金門縣|連江縣).*/);
  return match ? match[0] : shippingMethod;
}

export function deriveReturnChannel(record, source) {
  if (record?.channel) return record.channel;
  if (source === 'online_delivery' || source === 'order_content') return 'UrMart 線上';
  if (source === 'special_delivery') return record?.warehouse || '特例出貨';
  return 'URMART';
}

function resolveAutoAddress(record) {
  if (record.shippingMethod) {
    return extractAddressOnly(record.shippingMethod);
  }
  if (record.warehouse) {
    return record.warehouse === '藍田倉庫' ? '新北市藍田區藍田路100號' : '台北市信義區黑貓路50號';
  }
  if (record.channel) {
    if (record.channel.includes('寶雅')) return '台北市信義區忠孝東路五段100號(寶雅台北店)';
    if (record.channel.includes('迪卡儂')) return '台北市內湖區新湖一路128號(迪卡儂內湖店)';
    if (record.channel.includes('全聯')) return '新北市板橋區文化路一段100號(全聯板橋店)';
    return '新北市防科路二段200號';
  }
  return '新北市五股區五工路100號(線上出貨一號倉)';
}

export function buildInitialReturnForm(record, source) {
  const autoName = record.recipient || record.applicant || record.creator || record.name || '王小明';
  const autoPhone = record.phone || '0912345678';
  const itemsToUse = record.items?.length > 0 ? record.items : itemGroupA;

  return {
    originalOrderId: record.orderId || record.id,
    returnName: autoName,
    returnPhone: autoPhone,
    returnAddress: parseTaiwanAddress(resolveAutoAddress(record)),
    returnQuantity: 1,
    returnChannel: deriveReturnChannel(record, source),
    remark: '',
    needsStockIn: '',
    returnReason: '',
    needsDispatch: null,
    dispatchSettings: createEmptyDispatchSettings(),
    products: itemsToUse.map(createProductLineFromOrderItem),
  };
}

export function openReturnCreateTab(record, source) {
  const draftId = `${Date.now()}`;
  saveReturnDraft(draftId, { record, source });
  navigateApp({ page: 'return_management', returnView: 'create', draftId });
}
