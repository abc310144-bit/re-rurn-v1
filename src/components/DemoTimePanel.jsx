import { useEffect, useState } from 'react';
import {
  clearMockTaiwanDateTime,
  formatTaiwanDateTimeDisplay,
  getMockTaiwanDateTime,
  getTaiwanDateTime,
  setMockTaiwanDateTime,
} from '../taiwanTime';

function buildDefaultMockValue() {
  const parts = getTaiwanDateTime();
  const pad = (n) => String(n).padStart(2, '0');
  return `${parts.year}-${pad(parts.month)}-${pad(parts.day)}T${pad(parts.hour)}:${pad(parts.minute)}`;
}

export default function DemoTimePanel() {
  const [open, setOpen] = useState(false);
  const [mockValue, setMockValue] = useState(buildDefaultMockValue);
  const [displayTime, setDisplayTime] = useState(() => formatTaiwanDateTimeDisplay());

  useEffect(() => {
    const refresh = () => setDisplayTime(formatTaiwanDateTimeDisplay());
    window.addEventListener('urmart-mock-time-changed', refresh);
    return () => window.removeEventListener('urmart-mock-time-changed', refresh);
  }, []);

  const usingMock = Boolean(getMockTaiwanDateTime());

  return (
    <div className="fixed bottom-4 left-4 z-[70]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="px-3 py-2 text-xs bg-gray-900/90 text-white rounded shadow-lg hover:bg-gray-900"
      >
        測試時間 {usingMock ? '(模擬中)' : '(台灣時間)'}
      </button>

      {open && (
        <div className="mt-2 w-[min(92vw,320px)] bg-white border border-gray-200 rounded-lg shadow-xl p-4 text-xs">
          <p className="font-semibold text-gray-800 mb-1">台灣時間測試</p>
          <p className="text-gray-500 mb-3">目前判定時間：{displayTime}</p>
          <label className="block text-gray-600 font-medium mb-1">模擬台灣時間</label>
          <input
            type="datetime-local"
            value={mockValue}
            onChange={(e) => setMockValue(e.target.value)}
            className="w-full border border-gray-300 rounded px-2 py-1.5 mb-3 focus:outline-none focus:border-[#1890ff]"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMockTaiwanDateTime(mockValue);
                setDisplayTime(formatTaiwanDateTimeDisplay(getMockTaiwanDateTime()));
              }}
              className="px-3 py-1.5 bg-[#1890ff] text-white rounded"
            >
              套用
            </button>
            <button
              type="button"
              onClick={() => {
                clearMockTaiwanDateTime();
                setMockValue(buildDefaultMockValue());
                setDisplayTime(formatTaiwanDateTimeDisplay());
              }}
              className="px-3 py-1.5 border border-gray-300 rounded text-gray-600"
            >
              恢復真實時間
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
