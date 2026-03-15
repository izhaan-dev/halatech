function ContactPage() {
  return (
    <div className="stagger space-y-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-soft sm:p-10">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Contact Us</h1>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Contact Information</h2>
          <div className="mt-4 space-y-3 text-slate-600">
            <p>
              <span className="font-medium text-slate-800">Office Location:</span> [Placeholder Address]
            </p>
            <p>
              <span className="font-medium text-slate-800">Phone Number:</span> [Placeholder Phone]
            </p>
            <p>
              <span className="font-medium text-slate-800">Email:</span> [Placeholder Email]
            </p>
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Contact Form</h2>
          <form className="mt-4 space-y-4">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none transition focus:border-brand-700 focus:ring-2 focus:ring-brand-200"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none transition focus:border-brand-700 focus:ring-2 focus:ring-brand-200"
              />
            </div>

            <div>
              <label htmlFor="company" className="mb-1 block text-sm font-medium text-slate-700">
                Company
              </label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Enter your company name"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none transition focus:border-brand-700 focus:ring-2 focus:ring-brand-200"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="How can we help with your industrial chemical or technical requirements?"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none transition focus:border-brand-700 focus:ring-2 focus:ring-brand-200"
              />
            </div>

            <button
              type="submit"
              className="inline-flex rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              Submit
            </button>
          </form>
        </article>
      </section>
    </div>
  )
}

export default ContactPage
