import { formatMinor, type CashMonthResult, type CurrencyCode } from "@/lib/finance/model";

export function CashFlowChart({
  months,
  currency,
  labelId,
}: {
  months: CashMonthResult[] | null;
  currency: CurrencyCode;
  labelId: string;
}) {
  const blockedAt = months?.findIndex((month) => month.status === "blocked") ?? -1;
  const plotted = months ? months.slice(0, blockedAt === -1 ? months.length : blockedAt) : [];
  const points = plotted.filter((month) => month.closingMinor !== null);
  const summary = summarise(points, months, currency);

  return (
    <figure>
      {points.length === 0 ? <EmptyChart labelId={labelId} /> : <ChartSvg points={points} currency={currency} labelId={labelId} />}
      <p id={labelId} className="mt-3 text-[13px] leading-5 text-steel">
        {summary}
      </p>
      {months && months.length > 0 ? (
        <div className="table-scroll mt-4">
          <table>
            <caption className="px-3 py-2 text-left text-[13px] text-steel">Closing balances shown by the chart. Scroll horizontally if a column is out of view.</caption>
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col" className="num">Opening</th>
                <th scope="col" className="num">Inflow</th>
                <th scope="col" className="num">Outflow</th>
                <th scope="col" className="num">Closing</th>
                <th scope="col">Position</th>
              </tr>
            </thead>
            <tbody>
              {months.map((month) => (
                <tr key={month.label}>
                  <th scope="row" className="font-sans font-medium normal-case tracking-normal">
                    {month.label}
                  </th>
                  <td className="num">{moneyOrBlank(month.openingMinor, currency)}</td>
                  <td className="num">{moneyOrBlank(month.inflowMinor, currency)}</td>
                  <td className="num">{moneyOrBlank(month.outflowMinor, currency)}</td>
                  <td className="num">{moneyOrBlank(month.closingMinor, currency)}</td>
                  <td>{positionLabel(month)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </figure>
  );
}

function ChartSvg({ points, currency, labelId }: { points: CashMonthResult[]; currency: CurrencyCode; labelId: string }) {
  const width = 640;
  const height = 240;
  const left = 16;
  const right = 16;
  const top = 28;
  const bottom = 36;
  const values = points.map((point) => point.closingMinor ?? 0);
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const span = max - min || 1;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const x = (index: number) => (points.length === 1 ? left + plotWidth / 2 : left + (index / (points.length - 1)) * plotWidth);
  const y = (value: number) => top + ((max - value) / span) * plotHeight;
  const zeroY = y(0);
  const line = points.map((point, index) => `${x(index)},${y(point.closingMinor ?? 0)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby={labelId} className="h-60 w-full border border-mist bg-paper">
      <line x1={left} x2={width - right} y1={zeroY} y2={zeroY} stroke="#142b3b" strokeWidth="1.25" />
      <text x={left} y={zeroY - 6} fill="#3e5563" fontSize="12" style={{ fontFamily: "var(--font-ibm-mono), ui-monospace, monospace" }}>
        0
      </text>
      {points.length > 1 ? <polyline points={line} fill="none" stroke="#142b3b" strokeWidth="1.75" /> : null}
      {points.map((point, index) => {
        const value = point.closingMinor ?? 0;
        const negative = value < 0;
        const cx = x(index);
        const cy = y(value);
        return (
          <g key={point.label}>
            {negative ? (
              <rect x={cx - 4} y={cy - 4} width="8" height="8" fill="#8e2a24" />
            ) : (
              <circle cx={cx} cy={cy} r="4" fill="#246b52" />
            )}
            {points.length <= 6 ? (
              <text x={cx} y={negative ? cy + 18 : cy - 10} textAnchor="middle" fill="#142b3b" fontSize="12" style={{ fontFamily: "var(--font-ibm-mono), ui-monospace, monospace" }}>
                {formatMinor(value, currency)}
              </text>
            ) : null}
            <text x={cx} y={height - 12} textAnchor="middle" fill="#3e5563" fontSize="12" style={{ fontFamily: "var(--font-ibm-sans), sans-serif" }}>
              {point.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function EmptyChart({ labelId }: { labelId: string }) {
  return (
    <svg viewBox="0 0 640 180" role="img" aria-labelledby={labelId} className="h-44 w-full border border-mist bg-paper">
      <line x1="16" x2="624" y1="120" y2="120" stroke="#142b3b" strokeWidth="1.25" />
      <text x="16" y="112" fill="#3e5563" fontSize="12" style={{ fontFamily: "var(--font-ibm-mono), ui-monospace, monospace" }}>
        0
      </text>
      <text x="320" y="72" textAnchor="middle" fill="#142b3b" fontSize="14" style={{ fontFamily: "var(--font-ibm-sans), sans-serif" }}>
        No closing balances to plot
      </text>
    </svg>
  );
}

function summarise(points: CashMonthResult[], months: CashMonthResult[] | null, currency: CurrencyCode): string {
  if (!months || points.length === 0) {
    return "No cash series is plotted. Enter opening cash, inflows and outflows, then calculate. Blank amounts are not drawn as zero.";
  }
  const firstNegative = points.find((point) => (point.closingMinor ?? 0) < 0);
  const blocked = months.some((month) => month.status === "blocked");
  const range = `${points[0]?.label} to ${points[points.length - 1]?.label}`;
  const shortfall = firstNegative?.closingMinor !== undefined && firstNegative.closingMinor !== null
    ? ` The first plotted shortfall is ${firstNegative.label} at ${formatMinor(firstNegative.closingMinor, currency)}.`
    : " None of the plotted closing balances are negative.";
  const incomplete = blocked ? " Later months are omitted because an earlier amount is missing." : "";
  return `Closing cash from ${range}.${shortfall}${incomplete} Square marks are shortfalls. Round marks are zero or positive. The table lists every month.`;
}

function moneyOrBlank(minor: number | null, currency: CurrencyCode): string {
  return minor === null ? "Not available" : formatMinor(minor, currency);
}

function positionLabel(month: CashMonthResult): string {
  if (month.status === "blocked") return month.blockedReason ?? "Not available";
  if (month.closingMinor === null) return "Not available";
  if (month.closingMinor < 0) return "Shortfall";
  return "Covered";
}
