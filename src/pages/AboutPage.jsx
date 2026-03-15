const missionItems = [
  'Provide high-quality chemical solutions',
  'Deliver technical expertise and industry knowledge',
  'Build long-term partnerships with clients and suppliers',
]

const team = ['Founder / Director', 'Technical Advisor']

function AboutPage() {
  return (
    <div className="stagger space-y-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-10">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">About Us</h1>
        <p className="mt-5 max-w-4xl leading-relaxed text-slate-600">
          Hala Technical Solutions is a supplier of specialized industrial chemicals and technical services for the oil and gas, petrochemical, and industrial sectors. Our mission is to deliver reliable and high-performance solutions through partnerships with leading global manufacturers and strong technical expertise.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Vision</h2>
          <p className="mt-3 leading-relaxed text-slate-600">To become a trusted technical solutions provider for the oil and gas industry.</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Mission</h2>
          <ul className="mt-3 space-y-2 text-slate-600">
            {missionItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-brand-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Our Team</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {team.map((role) => (
            <article key={role} className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="mb-4 h-16 w-16 rounded-full bg-brand-100" />
              <h3 className="text-lg font-semibold text-slate-900">{role}</h3>
              <p className="mt-2 text-slate-600">Profile placeholder. Add biography and professional background here.</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AboutPage
