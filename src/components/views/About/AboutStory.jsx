import { Link } from 'react-router-dom'

const STORY_STATS = [
  {
    value: '10K+',
    label: 'Readers',
    cardClass: 'bg-gray-950 text-white',
    labelClass: 'text-gray-400',
  },
  {
    value: '2K+',
    label: 'Resources',
    cardClass: 'bg-amber-100',
    labelClass: 'text-gray-600',
  },
  {
    value: '50+',
    label: 'Categories',
    cardClass: 'border border-gray-200',
    labelClass: 'text-gray-500',
  },
  {
    value: '24/7',
    label: 'Access',
    cardClass: 'border border-gray-200',
    labelClass: 'text-gray-500',
  },
]

function AboutStory() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-amber-700">Our story</p>
          <h2 className="mt-2 text-3xl font-black">Made for curious readers</h2>
          <p className="mt-5 leading-7 text-gray-600">
            E-Book brings books and readers together in a clean digital space. Whether you want a
            fictional escape, practical knowledge, or a fresh perspective, our platform keeps
            discovery simple.
          </p>
          <p className="mt-4 leading-7 text-gray-600">
            The experience is intentionally focused: clear navigation, useful categories, readable
            layouts, and an account area that gets out of your way.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-block rounded-xl bg-gray-950 px-5 py-3 font-semibold text-white hover:bg-gray-800"
          >
            Talk to us
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {STORY_STATS.map((stat) => (
            <div key={stat.label} className={`rounded-2xl p-6 ${stat.cardClass}`}>
              <p className="text-4xl font-black">{stat.value}</p>
              <p className={`mt-2 text-sm ${stat.labelClass}`}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutStory
