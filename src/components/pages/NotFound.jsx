import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function NotFound() {
  useEffect(() => {
    document.title = '404 | E-Book'
  }, [])

  return (
    <main className="flex min-h-[calc(100vh-160px)] items-center justify-center bg-gray-50 px-5 py-20">
      <section className="max-w-lg rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
          404 ERROR
        </span>
        <h1 className="mt-5 text-4xl font-black tracking-tight text-gray-950">
          Page not found
        </h1>
        <p className="mt-3 text-gray-600">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <Link
          to="/"
          className="mt-7 inline-block rounded-xl bg-gray-950 px-6 py-3 font-semibold text-white hover:bg-gray-800"
        >
          Back to Home
        </Link>
      </section>
    </main>
  )
}

export default NotFound
