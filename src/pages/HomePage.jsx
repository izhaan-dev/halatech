const strengths = [
  {
    title: 'Industry Experience',
    text: 'Backed by professionals with over 30 years of experience in the oil and gas industry.',
  },
  {
    title: 'Global Partnerships',
    text: 'Strategic partnerships with internationally recognized chemical manufacturers.',
  },
  {
    title: 'Technical Support',
    text: 'Providing product selection, application support, and field guidance.',
  },
  {
    title: 'Reliable Supply',
    text: 'Ensuring timely delivery of high-quality chemical solutions.',
  },
]

const partners = ['ITW Technologies', 'Dorf Ketal', 'Kukil Co., Ltd.']

const projects = [
  'ITW Project Placeholder 01',
  'ITW Project Placeholder 02',
  'ITW Project Placeholder 03',
]

function HomePage() {
  return (
    <div className="stagger space-y-14 sm:space-y-16">
      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-10">
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-brand-700">Hala Technical Solutions</p>
        <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
          Industrial Chemical and Technical Solutions for Oil and Gas Industry
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Delivering reliable chemical technologies and technical support through strategic partnerships with global manufacturers.
        </p>
      </section>

      <section className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-10">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">About Hala Technical Solutions</h2>
        <p className="max-w-4xl leading-relaxed text-slate-600">
          Hala Technical Solutions is a technical supply and service company specializing in industrial chemicals and process solutions for the oil and gas and petrochemical industries. Through partnerships with global manufacturers such as ITW Technologies, Dorf Ketal, and Kukil Co. Ltd., we deliver high-performance chemical products and technical expertise to support refinery operations, maintenance, and production efficiency.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Key Strengths</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {strengths.map((item) => (
            <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft">
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-10">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Partners</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {partners.map((partner) => (
            <div
              key={partner}
              className="flex min-h-28 items-center justify-center rounded-xl border border-dashed border-brand-300 bg-brand-50 px-4 text-center font-medium text-brand-800"
            >
              {partner} Logo Placeholder
            </div>
          ))}
        </div>
        <p className="max-w-4xl leading-relaxed text-slate-600">
          We collaborate with leading global manufacturers to deliver proven technologies and chemical solutions to the oil and gas and industrial sectors.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Featured Projects</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((project) => (
            <article key={project} className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft">
              <p className="text-sm uppercase tracking-widest text-brand-700">With ITW</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">{project}</h3>
              <p className="mt-2 text-slate-600">Project detail placeholder for upcoming reference case study.</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
