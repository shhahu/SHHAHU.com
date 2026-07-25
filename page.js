import ElementTile from '../../components/ElementTile';

export const metadata = { title: 'About — SHHAHU AI' };

const VALUES = [
  { number: '01', symbol: 'Ac', title: 'Accuracy first', description: 'Every calculator ships with the formula shown, not hidden — check our work.' },
  { number: '02', symbol: 'Op', title: 'Open workflow', description: 'No lock-in. Export results, copy formulas, and use the assistant without a paywall for the basics.' },
  { number: '03', symbol: 'Sf', title: 'Built for safety', description: 'Plant listings surface hazard classes and safety ratings up front, not buried in a PDF.' },
];

const TEAM = [
  { number: '11', symbol: 'Na', title: 'Nadia Farooq', description: 'Co-founder — process engineering background, 8 years in specialty chemicals.' },
  { number: '12', symbol: 'Ka', title: 'Kabir Ahmed', description: 'Co-founder — ML systems, previously built lab-automation tooling.' },
  { number: '13', symbol: 'Ta', title: 'Tara Iqbal', description: 'Head of Product — chemistry educator turned interface designer.' },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-reagent">About SHHAHU AI</p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            We build the tools we wished we had in the lab.
          </h1>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-muted">
            SHHAHU AI started as a set of internal scripts for balancing equations and
            checking dilution math on a night shift. It grew into a full assistant,
            a directory of chemical plants, and a calculator bench used by students,
            researchers, and process engineers who want an answer they can verify,
            not just trust.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <h2 className="font-display text-2xl font-semibold">What we optimize for</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {VALUES.map((v) => (
            <ElementTile key={v.symbol} {...v} />
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="font-display text-2xl font-semibold">The team</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {TEAM.map((t) => (
              <ElementTile key={t.symbol} {...t} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="element-tile text-center">
            <p className="font-display text-3xl font-semibold text-reagent">40K+</p>
            <p className="mt-2 font-body text-sm text-muted">Calculations run monthly</p>
          </div>
          <div className="element-tile text-center">
            <p className="font-display text-3xl font-semibold text-reagent">180</p>
            <p className="mt-2 font-body text-sm text-muted">Plants listed worldwide</p>
          </div>
          <div className="element-tile text-center">
            <p className="font-display text-3xl font-semibold text-reagent">4.8/5</p>
            <p className="mt-2 font-body text-sm text-muted">Average user rating</p>
          </div>
        </div>
      </section>
    </div>
  );
}
