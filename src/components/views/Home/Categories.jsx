import { Link } from 'react-router-dom'

const CATEGORIES = [
  {
    icon: '📚',
    title: 'Fiction',
    description: 'Stories that stay with you.',
    badgeClass: 'bg-gray-950 text-white',
  },
  {
    icon: '💡',
    title: 'Self Growth',
    description: 'Build better habits.',
    badgeClass: 'bg-amber-100',
  },
  {
    icon: '💻',
    title: 'Technology',
    description: 'Learn modern ideas.',
    badgeClass: 'bg-gray-100',
  },
  {
    icon: '🌍',
    title: 'Travel',
    description: 'Explore through pages.',
    badgeClass: 'bg-gray-100',
  },
]

function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-amber-700">Browse</p>
          <h2 className="mt-2 text-3xl font-black">Popular categories</h2>
        </div>
        <Link to="/about" className="text-sm font-semibold text-gray-700 hover:text-black">
          View collection →
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((category) => (
          <article
            key={category.title}
            className="rounded-2xl border border-gray-200 p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div
              className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${category.badgeClass}`}
            >
              {category.icon}
            </div>
            <h3 className="font-bold">{category.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{category.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Categories
