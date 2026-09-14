import { BrowserMockup, PhoneMockup } from './DeviceMockups'

const mobilePoints = [
  ['Adaptive capture profiles', 'Package-aware prompts keep evidence collection focused and complete.'],
  ['Bounded offline state', 'Field work continues without connectivity, then reconciles safely.'],
  ['Hardware provenance', 'GPS, accuracy margins, timestamps, and file fingerprints travel with every file.'],
]

const panelPoints = [
  ['Systemic priority queues', 'Surface risk-led cases instead of forcing officers through raw submissions.'],
  ['Visual compliance mapping', 'Translate label requirements into a clear supported, conflicting, or absent view.'],
  ['Evidence-grounded review', 'Keep every final decision tied to the source observation and its audit trail.'],
]

function PointList({ points }: { points: string[][] }) {
  return (
    <ul className="flex flex-col divide-y divide-border border-y border-border">
      {points.map(([title, description]) => (
        <li key={title} className="grid gap-2 py-5 sm:grid-cols-[minmax(10rem,0.7fr)_1fr] sm:gap-6">
          <strong className="font-serif text-lg font-bold text-primary">{title}</strong>
          <span className="text-sm leading-6 text-muted-foreground">{description}</span>
        </li>
      ))}
    </ul>
  )
}

export function HeroSection() {
  return (
    <section id="explore" className="scroll-mt-20 hero-field">
      <div className="container hero">
        <div className="grid gap-16 border-b border-border pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-24">
          <div className="flex flex-col items-start gap-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Smart India Hackathon 2026</p>
            <div className="flex flex-col gap-6">
              <h1 className="max-w-3xl text-balance font-serif text-5xl font-bold leading-[0.98] tracking-[-0.04em] text-primary sm:text-6xl lg:text-8xl">Evidence before interpretation.</h1>
              <p className="max-w-xl text-pretty text-lg leading-8 text-muted-foreground">e-Nirikshan is an evidence-first legal metrology workflow that turns a field observation into a defensible, reviewable proof trail.</p>
            </div>
            <a href="https://example.com" target="_blank" rel="noreferrer" className="border-b-2 border-accent-foreground pb-1 text-sm font-semibold text-primary hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open prototype</a>
          </div>
          <div className="border-l-4 border-accent-foreground bg-secondary p-7 sm:p-9"><p className="mb-8 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">The premise</p><p className="font-serif text-2xl font-bold leading-9 text-primary">Raw capture, rule evaluation, and human validation should never be the same thing.</p><p className="mt-8 border-t border-border pt-6 text-sm leading-6 text-muted-foreground">Separate the source signal from its interpretation, preserve its provenance, and make the final call accountable.</p></div>
        </div>
        <div className="mt-24 flex flex-col gap-28">
          <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"><PhoneMockup /><div className="flex flex-col gap-8"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">01 | Field capture</p><h2 className="font-serif text-3xl font-bold tracking-tight text-primary sm:text-4xl">Make the right evidence easy to collect.</h2></div><PointList points={mobilePoints} /></div></div>
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20"><div className="order-2 flex flex-col gap-8 lg:order-1"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">02 | Formal review</p><h2 className="font-serif text-3xl font-bold tracking-tight text-primary sm:text-4xl">Give officers a clean line from signal to decision.</h2></div><PointList points={panelPoints} /></div><div className="order-1 lg:order-2"><BrowserMockup /></div></div>
        </div>
      </div>
    </section>
  )
}
