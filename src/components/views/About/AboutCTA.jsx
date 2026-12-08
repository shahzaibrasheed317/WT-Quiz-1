import { Link } from 'react-router-dom'

function AboutCTA() {
  return (
    <aside className="mx-auto max-w-7xl px-5 py-16 text-center lg:px-8">
      <div className="rounded-3xl bg-gray-950 p-10 text-white">
        <h2 className="text-3xl font-black">Ready to find your next book?</h2>
        <p className="mx-auto mt-3 max-w-xl text-gray-400">
          Create your free account and start exploring.
        </p>
        <Link
          to="/signup"
          className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-gray-950 hover:bg-gray-100"
        >
          Create Account
        </Link>
      </div>
    </aside>
  )
}

export default AboutCTA
