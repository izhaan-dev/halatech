const partners = [
  {
    name: 'ITW Technologies',
    description: 'A global provider of specialty chemicals and industrial maintenance solutions.',
  },
  {
    name: 'Dorf Ketal',
    description:
      'Leading manufacturer of specialty chemicals for oil refining and petrochemical industries.',
  },
  {
    name: 'Kukil Co., Ltd.',
    description: 'Manufacturer of catalysts and chemical solutions for refinery processes.',
  },
]

function PartnersPage() {
  return (
    <div className="stagger space-y-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-10">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Partner Companies</h1>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {partners.map((partner) => (
          <article key={partner.name} className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="mb-4 flex h-14 items-center justify-center rounded-md border border-dashed border-brand-300 bg-brand-50 text-sm font-medium text-brand-800">
              {partner.name} Logo
            </div>
            <h2 className="text-xl font-semibold text-slate-900">{partner.name}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{partner.description}</p>
          </article>
        ))}
      </section>
    </div>
  )
}

export default PartnersPage
