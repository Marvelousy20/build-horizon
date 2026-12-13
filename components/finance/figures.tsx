import { formatIsoDate, formatMinor, type CurrencyCode } from "@/lib/finance/model";

export function MoneyFigure({
  minor,
  currency,
  reason,
}: {
  minor: number | null;
  currency: CurrencyCode;
  reason?: string | null;
}) {
  if (minor === null) {
    return (
      <span className="block">
        <span className="block text-[15px]">Not available</span>
        {reason ? <span className="mt-1 block text-[13px] leading-5 text-steel">{reason}</span> : null}
      </span>
    );
  }
  return <span className="nums text-[15px]">{formatMinor(minor, currency)}</span>;
}

export function DateFigure({ iso, reason }: { iso: string | null; reason?: string | null }) {
  const formatted = iso ? formatIsoDate(iso) : null;
  if (!formatted) {
    return (
      <span className="block">
        <span className="block text-[15px]">Not available</span>
        {reason ? <span className="mt-1 block text-[13px] leading-5 text-steel">{reason}</span> : null}
      </span>
    );
  }
  return <span>{formatted}</span>;
}

export function signedMoney(minor: number | null, currency: CurrencyCode): string {
  if (minor === null) return "Not available";
  if (minor > 0) return `+${formatMinor(minor, currency)}`;
  return formatMinor(minor, currency);
}
