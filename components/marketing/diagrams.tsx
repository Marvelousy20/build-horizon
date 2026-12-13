const sources = ["Budget / BOQ", "Orders", "Invoices", "Payments", "Progress"];

export function EvidenceDiagram() {
  return (
    <figure className="bg-paper px-5 py-6 md:px-8">
      <figcaption className="eyebrow">From records to a decision</figcaption>
      <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,0.8fr)] md:items-center">
        <ul className="border border-mist">
          {sources.map((source) => (
            <li key={source} className="border-b border-mist px-3 py-3 text-[15px] last:border-b-0">
              {source}
            </li>
          ))}
        </ul>
        <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-steel md:px-3" aria-hidden="true">
          Converge
        </p>
        <ol className="border border-petrol">
          <li className="border-b border-petrol px-3 py-4">
            <span className="font-mono text-[12px] text-steel">01</span>
            <span className="mt-1 block text-[18px]">Reconciliation</span>
          </li>
          <li className="bg-petrol px-3 py-4 text-chalk">
            <span className="font-mono text-[12px] text-[#d5ddd8]">02</span>
            <span className="mt-1 block text-[18px]">Forecast</span>
          </li>
        </ol>
      </div>
      <p className="mt-4 max-w-[58ch] text-[13px] leading-5 text-steel">
        The diagram shows the intended path. It does not contain extracted amounts. Payments are not used as a substitute for progress.
      </p>
    </figure>
  );
}

export function TraceabilityDiagram() {
  const steps = [
    ["Source", "A budget line, order, invoice, payment or progress note, with a page, sheet or row when the service can point to it."],
    ["Review", "A person confirms, corrects or rejects the reading. The original stays available beside the correction."],
    ["Figure", "Remaining cost, cash or the funding gap, each with an as-of date and the basis used."],
  ];
  return (
    <ol className="border-y border-mist">
      {steps.map(([title, body], index) => (
        <li key={title} className="grid gap-2 border-b border-mist px-5 py-5 last:border-b-0 md:grid-cols-[8rem_1fr] md:px-8">
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-steel">0{index + 1} {title}</span>
          <p className="max-w-[62ch] text-[15px] leading-6">{body}</p>
        </li>
      ))}
    </ol>
  );
}

export function CostCashDiagram() {
  return (
    <figure className="bg-paper">
      <figcaption className="sr-only">
        Final cost is a stock of work still to complete. Cash runway is a monthly balance that can turn negative before the work is finished.
      </figcaption>
      <div className="grid md:grid-cols-2">
        <div className="border-b border-mist px-5 py-5 md:border-r md:border-b-0">
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-steel">Final cost</p>
          <p className="mt-3 font-display text-[28px] leading-none">Paid + remaining work</p>
          <p className="mt-3 text-[14px] leading-6 text-steel">A single sum at completion. It does not say which month the cash has to leave.</p>
        </div>
        <div className="px-5 py-5">
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-steel">Cash runway</p>
          <p className="mt-3 font-display text-[28px] leading-none">Opening + in − out</p>
          <p className="mt-3 text-[14px] leading-6 text-steel">A monthly balance. The first negative closing is a shortfall, even when the final cost is unchanged.</p>
        </div>
      </div>
    </figure>
  );
}
