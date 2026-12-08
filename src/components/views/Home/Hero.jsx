import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="bg-gray-50">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div>
          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
            YOUR DIGITAL LIBRARY
          </span>
          <h1 className="mt-5 text-5xl font-black tracking-tight text-gray-950 sm:text-6xl">
            Read more.
            <br />
            <span className="text-gray-500">Discover more.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Explore a growing collection of books designed to inspire curiosity, improve your
            skills, and make every reading session worthwhile.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/signup"
              className="rounded-xl bg-gray-950 px-6 py-3.5 font-semibold text-white hover:bg-gray-800"
            >
              Start Reading
            </Link>
            <Link
              to="/about"
              className="rounded-xl border border-gray-300 px-6 py-3.5 font-semibold hover:bg-white"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="relative">
          <figure className="mx-auto max-w-md rounded-3xl bg-gray-950 p-5 shadow-2xl">
            <div className="rounded-2xl bg-gradient-to-br from-amber-200 via-orange-100 to-white p-8">
              <p className="text-sm font-bold uppercase tracking-widest text-gray-600">
                Featured
              </p>
              <h2 className="mt-20 text-4xl font-black text-gray-950">
                The Art of
                <br />
                Reading
              </h2>
              <p className="mt-3 text-sm text-gray-600">E-Book Collection</p>
              <div className="mt-20 flex justify-between text-xs font-semibold text-gray-500">
                <span>E-BOOK</span>
                <span>01</span>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}

export default Hero
