import { buildDispatchLogisticsRows } from '../dispatchDisplayUtils';

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start py-3 border-b border-[#f0f0f0] text-sm last:border-b-0">
      <div className="w-40 sm:w-48 shrink-0 text-gray-800 font-medium">{label}</div>
      <div className="flex-1 text-gray-700 break-words">{value || '—'}</div>
    </div>
  );
}

export default function DispatchLogisticsSection({ dispatchSettings, dispatchStatus, embedded = false }) {
  if (!dispatchSettings) return null;

  const rows = buildDispatchLogisticsRows(dispatchSettings, dispatchStatus);

  return (
    <div className={embedded ? '' : 'mt-8'}>
      {!embedded && <h3 className="text-sm font-semibold text-gray-800 mb-3">派車物流資訊</h3>}
      <div className="border border-[#f0f0f0] rounded-lg px-5 sm:px-6 py-1 bg-[#fafafa]/60">
        <div className="max-w-3xl">
          {rows.map((row) => (
            <DetailRow key={row.label} label={row.label} value={row.value} />
          ))}
        </div>
      </div>
    </div>
  );
}
