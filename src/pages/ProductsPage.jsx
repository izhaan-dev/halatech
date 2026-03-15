const solutionGroups = [
  {
    title: 'ITW Technologies Products',
    items: [
      'Maintenance chemicals',
      'Industrial cleaning solutions',
      'Lubricants',
      'Equipment protection chemicals',
    ],
  },
  {
    title: 'Dorf Ketal Products',
    items: [
      'Refinery process chemicals',
      'Fuel additives',
      'Corrosion inhibitors',
      'Oilfield chemicals',
    ],
  },
  {
    title: 'Kukil Products',
    items: [
      'Refinery catalysts',
      'Process additives',
      'Specialty industrial chemicals',
    ],
  },
]

const industries = [
  'Oil and Gas',
  'Refineries',
  'Petrochemical Plants',
  'Industrial Manufacturing',
  'Energy Sector',
]

const reasons = [
  'Strategic partnerships with global chemical manufacturers',
  '30 plus years industry experience',
  'Technical product knowledge',
  'Reliable supply chain',
  'Customer-focused service',
]

function ProductsPage() {
  return (
    <div className="stagger space-y-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-10">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Products and Solutions</h1>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Industrial Chemical Solutions</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {solutionGroups.map((group) => (
            <article key={group.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-slate-900">{group.title}</h3>
              <ul className="mt-3 space-y-2 text-slate-600">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-brand-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Industries We Serve</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {industries.map((industry) => (
              <span key={industry} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                {industry}
              </span>
            ))}
          </div>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Why Choose Us</h2>
          <ul className="mt-3 space-y-2 text-slate-600">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-2">
                <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-brand-700" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  )
}

export default ProductsPage
