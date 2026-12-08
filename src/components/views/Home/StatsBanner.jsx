const STATS = [
  { value: '10K+', label: 'Readers' },
  { value: '2K+', label: 'Books & resources' },
  { value: '24/7', label: 'Access to your library' },
]

function StatsBanner() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="grid gap-6 rounded-3xl bg-gray-950 p-8 text-white md:grid-cols-3 md:p-10">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="text-4xl font-black">{stat.value}</p>
            <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default StatsBanner
