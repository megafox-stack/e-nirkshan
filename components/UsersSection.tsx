const users = [
  ['Consumers', 'Scan items and initiate tracking trails from store shelves, turning uncertainty into a clear first signal.'],
  ['Inspectors', 'Securely record absolute metadata evidence and preserve tamper-aware file provenance from the field.'],
  ['Government officers', 'Administer formal rule evaluations and issue final validation signatures against the evidence trail.'],
]

export function UsersSection() {
  return <section id="users" className="scroll-mt-20 bg-background"><div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32"><div className="mb-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">The ecosystem</p><h2 className="font-serif text-4xl font-bold tracking-tight text-primary sm:text-5xl">One trail. Three perspectives.</h2></div><p className="max-w-sm text-sm leading-6 text-muted-foreground">A shared evidence model lets every actor do their part without collapsing their responsibilities into one screen.</p></div><div className="grid border-y-2 border-primary md:grid-cols-3">{users.map(([title, text]) => <article key={title} className="border-b border-border px-0 py-8 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0"><p className="mb-16 font-serif text-2xl font-bold text-primary">{title}</p><p className="text-sm leading-6 text-muted-foreground">{text}</p></article>)}</div></div></section>
}
