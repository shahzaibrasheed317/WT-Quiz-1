import { Link } from 'react-router-dom'

const EXPLORE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const ACCOUNT_LINKS = [
  { to: '/signin', label: 'Sign In' },
  { to: '/signup', label: 'Create Account' },
  { to: '/contact', label: 'Help Center' },
]

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="mb-3 flex items-center gap-2 text-xl font-extrabold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-gray-950">
              E
            </span>
            E-Book
          </div>
          <p className="max-w-md text-sm leading-6 text-gray-400">
            A simple digital library for discovering thoughtful books, learning something new,
            and reading at your own pace.
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Explore</h3>
          <div className="space-y-2 text-sm">
            {EXPLORE_LINKS.map((item) => (
              <Link key={item.label} className="block hover:text-white" to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Account</h3>
          <div className="space-y-2 text-sm">
            {ACCOUNT_LINKS.map((item) => (
              <Link key={item.label} className="block hover:text-white" to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-gray-500">
        © 2026 E-Book. Built with React, Vite &amp; Tailwind CSS.
      </div>
    </footer>
  )
}

export default Footer
