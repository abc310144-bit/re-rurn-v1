import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';
import {
  getTakeDateBounds,
  isTakeDateSelectable,
} from '../takeDateRules';
import { isSunday, toYyyyMMdd, yyyyMMddToDate } from '../taiwanTime';

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

const TAKE_DATE_RULE_BULLETS = [
  '17:00 前建單：可預約 D+1 ~ D+7（日曆天）。',
  '17:00 後建單（含 17:00）：可預約 D+2 ~ D+8（日曆天）。',
  '每日 16:30 後，若取件日為隔日（D+1），已派車單不可「編輯派車」或「取消派車」。',
];

function parseViewMonth(value, fallbackDate) {
  const parsed = yyyyMMddToDate(value) || fallbackDate;
  return { year: parsed.getFullYear(), month: parsed.getMonth() };
}

function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const startPad = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < startPad; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day));
  }

  return cells;
}

function formatSelectedLabel(value) {
  if (!value) return '請選擇取件日期';
  const date = yyyyMMddToDate(value);
  if (!date) return '請選擇取件日期';
  const weekday = WEEKDAYS[date.getDay()];
  return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}（${weekday}）`;
}

function TakeDateRulesPopover({ bullets }) {
  return (
    <div className="absolute right-0 bottom-full mb-2 w-[min(92vw,280px)] rounded-lg border border-gray-200 bg-white px-3 py-3 text-[11px] text-gray-600 shadow-lg z-[80]">
      <div className="mb-2 text-xs font-semibold text-gray-800">選擇規則</div>
      <ul className="space-y-1.5 leading-relaxed list-disc pl-4">
        {bullets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="absolute -bottom-1.5 right-4 h-3 w-3 rotate-45 border-r border-b border-gray-200 bg-white" />
    </div>
  );
}

export default function TakeDatePicker({ value, onChange, hasError = false, onClearError }) {
  const [bounds, setBounds] = useState(() => getTakeDateBounds());
  const [open, setOpen] = useState(false);
  const [showRules, setShowRules] = useState(false);

  const minDate = useMemo(() => yyyyMMddToDate(bounds.minYyyyMMdd), [bounds.minYyyyMMdd]);
  const maxDate = useMemo(() => yyyyMMddToDate(bounds.maxYyyyMMdd), [bounds.maxYyyyMMdd]);

  const [view, setView] = useState(() => parseViewMonth(value, minDate || new Date()));

  useEffect(() => {
    const refresh = () => {
      const nextBounds = getTakeDateBounds();
      setBounds(nextBounds);
      const nextMin = yyyyMMddToDate(nextBounds.minYyyyMMdd);
      if (nextMin) {
        setView(parseViewMonth(value, nextMin));
      }
    };
    window.addEventListener('urmart-mock-time-changed', refresh);
    return () => window.removeEventListener('urmart-mock-time-changed', refresh);
  }, [value]);

  useEffect(() => {
    if (value) {
      setView(parseViewMonth(value, minDate || new Date()));
    }
  }, [value, minDate]);

  const borderClass = hasError ? 'border-red-500 bg-red-50/20' : 'border-gray-300';
  const cells = buildMonthGrid(view.year, view.month);

  const canGoPrev = minDate
    ? new Date(view.year, view.month, 1) > new Date(minDate.getFullYear(), minDate.getMonth(), 1)
    : false;
  const canGoNext = maxDate
    ? new Date(view.year, view.month, 1) < new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)
    : false;

  const handleSelect = (date) => {
    const next = toYyyyMMdd(date);
    if (!isTakeDateSelectable(next)) return;
    onChange?.(next);
    onClearError?.();
    setOpen(false);
  };

  return (
    <div className="space-y-1.5">
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={`w-full border rounded px-3 py-1.5 text-sm text-left focus:outline-none focus:border-[#1890ff] bg-white ${borderClass} ${value ? 'text-gray-800' : 'text-gray-400'}`}
        >
          {formatSelectedLabel(value)}
        </button>

        {open && (
          <div className="absolute left-0 right-0 top-full mt-1 z-[70] bg-white border border-gray-200 rounded-lg shadow-lg p-3">
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                disabled={!canGoPrev}
                onClick={() => setView((prev) => {
                  const nextMonth = prev.month === 0
                    ? { year: prev.year - 1, month: 11 }
                    : { year: prev.year, month: prev.month - 1 };
                  return nextMonth;
                })}
                className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-sm font-semibold text-gray-800">
                {view.year} 年 {view.month + 1} 月
              </span>
              <button
                type="button"
                disabled={!canGoNext}
                onClick={() => setView((prev) => {
                  const nextMonth = prev.month === 11
                    ? { year: prev.year + 1, month: 0 }
                    : { year: prev.year, month: prev.month + 1 };
                  return nextMonth;
                })}
                className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-2 text-[10px] text-gray-500">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded bg-[#1890ff]" />
                已選
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded ring-1 ring-[#1890ff] bg-white" />
                區間起迄
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded bg-gray-50 border border-gray-200" />
                週日不可選
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-1">
              {WEEKDAYS.map((label, index) => (
                <div
                  key={label}
                  className={`text-center text-[10px] font-semibold py-1 ${index === 0 ? 'text-gray-300' : 'text-gray-500'}`}
                >
                  {label}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {cells.map((date, index) => {
                if (!date) {
                  return <div key={`empty-${index}`} className="h-8" />;
                }

                const dateKey = toYyyyMMdd(date);
                const selectable = isTakeDateSelectable(dateKey);
                const selected = value === dateKey;
                const sunday = isSunday(date);
                const isRangeEdge = dateKey === bounds.minYyyyMMdd || dateKey === bounds.maxYyyyMMdd;

                return (
                  <button
                    key={dateKey}
                    type="button"
                    disabled={!selectable}
                    onClick={() => handleSelect(date)}
                    className={`h-8 rounded text-xs font-medium transition-colors ${
                      selected
                        ? 'bg-[#1890ff] text-white'
                        : selectable
                          ? isRangeEdge
                            ? 'text-[#1890ff] ring-1 ring-[#1890ff] bg-blue-50 hover:bg-blue-100'
                            : 'text-gray-800 hover:bg-blue-50'
                          : sunday
                            ? 'text-gray-300 bg-gray-50 cursor-not-allowed'
                            : 'text-gray-300 cursor-not-allowed'
                    }`}
                    title={
                      isRangeEdge
                        ? (dateKey === bounds.minYyyyMMdd ? '最早可取件日' : '最晚可取件日')
                        : undefined
                    }
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <div
          className="relative"
          onMouseEnter={() => setShowRules(true)}
          onMouseLeave={() => setShowRules(false)}
        >
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] text-[#1890ff] hover:bg-blue-100 transition-colors"
            aria-label="取件日期選擇規則"
          >
            <HelpCircle size={13} />
            選擇規則
          </button>
          {showRules && <TakeDateRulesPopover bullets={TAKE_DATE_RULE_BULLETS} />}
        </div>
      </div>
    </div>
  );
}
