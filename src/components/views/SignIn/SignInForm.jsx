import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function SignInForm() {
  const [showToast, setShowToast] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    e.currentTarget.reset()
    setShowToast(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setShowToast(false), 4000)
  }

  return (
    <>
      <article className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="mb-7">
          <h2 className="text-3xl font-black">Welcome back</h2>
          <p className="mt-2 text-sm text-gray-500">Sign in to your E-Book account.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="signin-email" className="mb-2 block text-sm font-semibold">
              Email address
            </label>
            <input
              id="signin-email"
              required
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-950"
            />
          </div>

          <div>
            <div className="mb-2 flex justify-between">
              <label htmlFor="signin-password" className="text-sm font-semibold">
                Password
              </label>
              <Link to="/contact" className="text-sm font-semibold text-amber-700 hover:underline">
                Forgot?
              </Link>
            </div>
            <input
              id="signin-password"
              required
              type="password"
              placeholder="••••••••"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-950"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-500">
            <input type="checkbox" className="h-4 w-4 rounded" />
            Remember me
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-gray-950 py-3.5 font-semibold text-white hover:bg-gray-800"
          >
            Sign In
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-gray-400">
          <div className="h-px flex-1 bg-gray-200" />
          OR
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <p className="mt-7 text-center text-sm text-gray-500">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-bold text-gray-950 underline">
            Create one
          </Link>
        </p>
      </article>

      <aside
        className={`pointer-events-none fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-xl bg-green-500 px-6 py-4 text-white shadow-xl transition-all duration-300 ${
          showToast ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
        </svg>
        <span className="font-medium">Demo account logged in successfully!</span>
      </aside>
    </>
  )
}

export default SignInForm
