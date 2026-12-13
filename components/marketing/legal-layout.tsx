export function LegalLayout({ sections }: { sections: { id: string; title: string; body: string[] }[] }) {
  return (
    <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-8 md:px-8 lg:grid-cols-12 lg:py-10 xl:px-14">
      <nav className="lg:col-span-3 lg:sticky lg:top-6 lg:self-start" aria-label="On this page">
        <ol className="space-y-2 border-t border-mist pt-3">
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-[14px] underline decoration-mist underline-offset-4">
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <article className="max-w-[68ch] lg:col-span-7 lg:col-start-5">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-6 border-b border-mist py-5">
            <h2 className="text-[24px] leading-tight">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-[16px] leading-7">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </article>
    </div>
  );
}
