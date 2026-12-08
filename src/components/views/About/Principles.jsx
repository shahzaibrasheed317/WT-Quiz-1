const PRINCIPLES = [
  {
    icon: '🎯',
    title: 'Simplicity',
    description: 'Useful features without unnecessary clutter.',
  },
  {
    icon: '🔎',
    title: 'Discovery',
    description: 'Make it easier to find your next meaningful read.',
  },
  {
    icon: '✨',
    title: 'Quality',
    description: 'A calm, consistent interface built around readers.',
  },
]

function Principles() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wider text-amber-700">What matters</p>
          <h2 className="mt-2 text-3xl font-black">Our principles</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <article key={item.title} className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="text-2xl">{item.icon}</div>
              <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Principles
