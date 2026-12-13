import { monthLabels } from "@/lib/finance/model";

export interface MonthDraft {
  id: string;
  inflow: string;
  outflow: string;
}

export function createMonthDrafts(count: number): MonthDraft[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `month-${index + 1}`,
    inflow: "",
    outflow: "",
  }));
}

export function MonthEditor({
  idPrefix,
  months,
  firstMonth,
  errors,
  onFirstMonth,
  onChange,
  onAdd,
  onRemove,
}: {
  idPrefix: string;
  months: MonthDraft[];
  firstMonth: string;
  errors: Record<string, string>;
  onFirstMonth: (value: string) => void;
  onChange: (id: string, field: "inflow" | "outflow", value: string) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
}) {
  const labels = monthLabels(months.length, firstMonth || null);
  return (
    <div>
      <div className="max-w-xs">
        <label className="block" htmlFor={`${idPrefix}-first-month`}>
          <span className="text-[13px] font-medium">First month</span>
          <span className="mt-1 block text-[13px] leading-5 text-steel">Optional. Leave blank to label the rows Month 1, Month 2, and so on.</span>
          <input
            id={`${idPrefix}-first-month`}
            className="rule-input"
            type="month"
            value={firstMonth}
            onChange={(event) => onFirstMonth(event.target.value)}
          />
        </label>
      </div>
      <div className="table-scroll mt-4">
        <table>
          <caption className="px-3 py-2 text-left text-[13px] text-steel">
            Enter an inflow and an outflow for each month. A blank cell stays unknown and blocks that closing balance.
          </caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col" className="num">Inflow</th>
              <th scope="col" className="num">Outflow</th>
              <th scope="col">
                <span className="sr-only">Row actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {months.map((month, index) => (
              <tr key={month.id}>
                <th scope="row" className="font-sans text-[14px] font-medium normal-case tracking-normal">
                  {labels[index]}
                </th>
                <td>
                  <input
                    aria-label={`${labels[index]} inflow`}
                    className="rule-input text-right"
                    inputMode="decimal"
                    autoComplete="off"
                    value={month.inflow}
                    aria-invalid={errors[`inflow-${month.id}`] ? true : undefined}
                    onChange={(event) => onChange(month.id, "inflow", event.target.value)}
                  />
                  {errors[`inflow-${month.id}`] ? <span className="mt-1 block text-right text-[13px] text-risk">{errors[`inflow-${month.id}`]}</span> : null}
                </td>
                <td>
                  <input
                    aria-label={`${labels[index]} outflow`}
                    className="rule-input text-right"
                    inputMode="decimal"
                    autoComplete="off"
                    value={month.outflow}
                    aria-invalid={errors[`outflow-${month.id}`] ? true : undefined}
                    onChange={(event) => onChange(month.id, "outflow", event.target.value)}
                  />
                  {errors[`outflow-${month.id}`] ? <span className="mt-1 block text-right text-[13px] text-risk">{errors[`outflow-${month.id}`]}</span> : null}
                </td>
                <td>
                  <button
                    type="button"
                    className="min-h-11 px-2 text-[13px] underline decoration-mist underline-offset-4 disabled:text-steel disabled:no-underline"
                    onClick={() => onRemove(month.id)}
                    disabled={months.length === 1}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        type="button"
        className="mt-3 min-h-11 text-[14px] underline decoration-mist underline-offset-4 disabled:text-steel"
        onClick={onAdd}
        disabled={months.length >= 18}
      >
        Add a month
      </button>
    </div>
  );
}
