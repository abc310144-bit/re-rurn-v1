export const thirtyMockProducts = [
  { productId: '4714941000352', productName: 'Tryall 無添加分離乳清蛋白 (原味無糖)' },
  { productId: '4714941000369', productName: '【低卡】奇亞籽輕盈能量棒 (可可可可風味)' },
  { productId: '4714941000017', productName: '高纖黑芝麻高鈣燕麥奶 1L (無糖版)' },
  { productId: '4714941000024', productName: 'Tryall 濃縮乳清蛋白 (經典宇治抹茶)' },
  { productId: '4714941000031', productName: '優質全能水解膠原蛋白粉 300g裝' },
  { productId: '4714941000048', productName: '無糖高纖純天然豆奶 450ml' },
  { productId: '4714941000055', productName: '頂級澳洲切絲純乳酪 150g' },
  { productId: '4714941000062', productName: 'Tryall 緩釋型酪蛋白隨身包 (香草芋頭)' },
  { productId: '4714941000079', productName: '生機奇亞籽輕食隨身包 (20入/盒)' },
  { productId: '4714941000086', productName: '有機大燕麥片高纖健康罐裝 800g' },
  { productId: '4714941000093', productName: '雙層防漏不鏽鋼運動搖搖杯 700ml' },
  { productId: '4714941000109', productName: '高濃度維他命C發泡錠 (香橙口味/20粒)' },
  { productId: '4714941000116', productName: '經典生機雙色藜麥即食麥片 500g' },
  { productId: '4714941000123', productName: '綜合低卡堅果隨手包 (沖繩黑糖風味)' },
  { productId: '4714941000130', productName: 'Tryall 大豆分離蛋白隨身包 (芝麻拿鐵)' },
  { productId: '4714941000147', productName: '頂級冷壓初榨椰子油健康瓶裝 500ml' },
  { productId: '4714941000154', productName: '原味無調味特大核桃仁 250g真空裝' },
  { productId: '4714941000161', productName: 'Tryall 純植物豌豆分離蛋白 (靜岡焙茶)' },
  { productId: '4714941000178', productName: '微卡糙米蒟蒻即食飯 (150g/包)' },
  { productId: '4714941000185', productName: '紐西蘭全脂天然鮮乳粉 1kg重量裝' },
  { productId: '4714941000192', productName: 'Tryall 運動專用多維度礦物質膠囊 (90粒)' },
  { productId: '4714941000208', productName: '低敏高纖燕麥能量手工餅乾 (12片裝)' },
  { productId: '4714941000215', productName: '生機秘魯頂級黑紅瑪卡膠囊 (60粒/瓶)' },
  { productId: '4714941000222', productName: 'Tryall 分離乳清蛋白 (台式黑糖珍奶)' },
  { productId: '4714941000239', productName: '優格專用高纖綜合乾燥果麥 350g' },
  { productId: '4714941000246', productName: '野生高純度深海魚油濃縮軟膠囊' },
  { productId: '4714941000253', productName: 'Tryall 質感霧面吸管防滑搖搖杯' },
  { productId: '4714941000260', productName: '微卡黑巧克力低脂燕麥能量棒' },
  { productId: '4714941000277', productName: '高效草本精華機能阻斷代謝膠囊' },
  { productId: '4714941000284', productName: 'Tryall 純分離乳清蛋白隨身包 (曼特寧咖啡)' }
];

function withExpiryBatch(items, duplicateIndex = 0) {
  return items.flatMap((item, index) => {
    const baseBatch = `EXP2026${String(index + 1).padStart(3, '0')}`;
    if (index === duplicateIndex) {
      const firstQty = Math.max(1, Math.ceil(item.orderQty / 2));
      const secondQty = Math.max(1, item.orderQty - firstQty);
      return [
        { ...item, expiryBatchNo: `${baseBatch}-A`, orderQty: firstQty },
        { ...item, expiryBatchNo: `${baseBatch}-B`, orderQty: secondQty },
      ];
    }
    return [{ ...item, expiryBatchNo: baseBatch }];
  });
}

const rawItemGroupA = [
  { ...thirtyMockProducts[0], orderQty: 3, originalPrice: 2160, discountPrice: 1720, blackCardPrice: 1428, planName: 'MSG 經典款2入組', optionContent: '原味隨身包*20' },
  { ...thirtyMockProducts[1], orderQty: 2, originalPrice: 600, discountPrice: 480, blackCardPrice: 420, planName: '輕食隨手包(12入/盒)', optionContent: '可可可可風味' },
  { ...thirtyMockProducts[2], orderQty: 5, originalPrice: 845, discountPrice: 799, blackCardPrice: 719, planName: '高鈣營養組', optionContent: '燕麥奶1L*5' },
  { ...thirtyMockProducts[3], orderQty: 1, originalPrice: 650, discountPrice: 590, blackCardPrice: 520, planName: '單罐嚐鮮裝', optionContent: '宇治抹茶風味' },
  { ...thirtyMockProducts[4], orderQty: 2, originalPrice: 1200, discountPrice: 1100, blackCardPrice: 990, planName: '雙罐美妍組', optionContent: '膠原蛋白粉*2' },
  { ...thirtyMockProducts[5], orderQty: 6, originalPrice: 210, discountPrice: 199, blackCardPrice: 180, planName: '半箱囤貨裝', optionContent: '無糖豆奶*6' },
  { ...thirtyMockProducts[6], orderQty: 4, originalPrice: 796, discountPrice: 699, blackCardPrice: 650, planName: '切絲乳酪分享包', optionContent: '乳酪絲150g*4' },
  { ...thirtyMockProducts[7], orderQty: 1, originalPrice: 550, discountPrice: 480, blackCardPrice: 430, planName: '隨身包體驗組', optionContent: '香草芋頭*5包' },
  { ...thirtyMockProducts[8], orderQty: 3, originalPrice: 1260, discountPrice: 1150, blackCardPrice: 999, planName: '輕食隨身箱', optionContent: '奇亞籽隨身包*3盒' },
  { ...thirtyMockProducts[9], orderQty: 2, originalPrice: 500, discountPrice: 450, blackCardPrice: 398, planName: '高纖燕麥囤貨雙罐', optionContent: '燕麥片800g*2' }
];

export const itemGroupA = withExpiryBatch(rawItemGroupA, 0);

const rawItemGroupB = [
  { ...thirtyMockProducts[10], orderQty: 1, originalPrice: 390, discountPrice: 350, blackCardPrice: 310, planName: '防滑搖搖杯組', optionContent: '經典霧灰 700ml' },
  { ...thirtyMockProducts[11], orderQty: 4, originalPrice: 600, discountPrice: 520, blackCardPrice: 480, planName: '發泡錠囤貨4入', optionContent: '香橙口味*4罐' },
  { ...thirtyMockProducts[12], orderQty: 2, originalPrice: 440, discountPrice: 399, blackCardPrice: 360, planName: '藜麥麥片雙袋組', optionContent: '雙色藜麥 500g*2' },
  { ...thirtyMockProducts[13], orderQty: 10, originalPrice: 1100, discountPrice: 990, blackCardPrice: 890, planName: '低卡堅果大禮包', optionContent: '黑糖堅果隨手包*10' },
  { ...thirtyMockProducts[14], orderQty: 2, originalPrice: 1300, discountPrice: 1180, blackCardPrice: 1040, planName: '大豆蛋白雙袋裝', optionContent: '芝麻拿鐵隨身包*2' },
  { ...thirtyMockProducts[15], orderQty: 1, originalPrice: 450, discountPrice: 399, blackCardPrice: 350, planName: '冷壓椰子油單瓶', optionContent: '初榨椰子油 500ml' },
  { ...thirtyMockProducts[16], orderQty: 3, originalPrice: 1050, discountPrice: 950, blackCardPrice: 870, planName: '特大核桃仁三包組', optionContent: '核桃仁 250g*3' },
  { ...thirtyMockProducts[17], orderQty: 5, originalPrice: 825, discountPrice: 750, blackCardPrice: 690, planName: '植物蛋白隨身五包', optionContent: '靜岡焙茶*5' },
  { ...thirtyMockProducts[18], orderQty: 12, originalPrice: 540, discountPrice: 480, blackCardPrice: 420, planName: '蒟蒻即食飯一箱', optionContent: '蒟蒻飯 150g*12包' },
  { ...thirtyMockProducts[19], orderQty: 2, originalPrice: 1580, discountPrice: 1400, blackCardPrice: 1290, planName: '鮮乳粉雙罐健康組', optionContent: '鮮乳粉 1kg*2' }
];

export const itemGroupB = withExpiryBatch(rawItemGroupB, 1);

const rawItemGroupC = [
  { ...thirtyMockProducts[20], orderQty: 1, originalPrice: 750, discountPrice: 680, blackCardPrice: 590, planName: '礦物質膠囊單瓶', optionContent: '多維度礦物質 90粒' },
  { ...thirtyMockProducts[21], orderQty: 3, originalPrice: 450, discountPrice: 399, blackCardPrice: 360, planName: '高纖手工餅乾三盒', optionContent: '燕麥手工餅乾*3盒' },
  { ...thirtyMockProducts[22], orderQty: 2, originalPrice: 1980, discountPrice: 1780, blackCardPrice: 1560, planName: '頂級瑪卡雙瓶精裝', optionContent: '黑紅瑪卡膠囊*2' },
  { ...thirtyMockProducts[23], orderQty: 4, originalPrice: 2600, discountPrice: 2360, blackCardPrice: 2000, planName: '黑糖珍奶蛋白四盒', optionContent: '台式黑糖珍奶*4盒' },
  { ...thirtyMockProducts[24], orderQty: 5, originalPrice: 1125, discountPrice: 999, blackCardPrice: 895, planName: '綜合乾燥果麥五袋', optionContent: '優格專用果麥 350g*5' },
  { ...thirtyMockProducts[25], orderQty: 1, originalPrice: 980, discountPrice: 880, blackCardPrice: 790, planName: '濃縮魚油單瓶組', optionContent: '深海魚油膠囊 60粒' },
  { ...thirtyMockProducts[26], orderQty: 2, originalPrice: 580, discountPrice: 499, blackCardPrice: 450, planName: '吸管搖搖杯雙色組', optionContent: '質感霧面杯*2' },
  { ...thirtyMockProducts[27], orderQty: 8, originalPrice: 640, discountPrice: 560, blackCardPrice: 480, planName: '低脂燕麥能量棒8入', optionContent: '黑巧克力能量棒*8' },
  { ...thirtyMockProducts[28], orderQty: 2, originalPrice: 1980, discountPrice: 1800, blackCardPrice: 1600, planName: '草本機能阻斷雙瓶', optionContent: '機能阻斷膠囊*2' },
  { ...thirtyMockProducts[29], orderQty: 15, originalPrice: 1500, discountPrice: 1350, blackCardPrice: 1200, planName: '純分離乳清十五包', optionContent: '曼特寧咖啡隨身包*15' }
];

export const itemGroupC = withExpiryBatch(rawItemGroupC, 2);
