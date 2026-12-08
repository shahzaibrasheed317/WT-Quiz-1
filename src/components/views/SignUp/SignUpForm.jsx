import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function SignUpForm() {
  const [error, setError] = useState('')
  const [showToast, setShowToast] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const password = form.elements.password.value
    const confirm = form.elements.confirm.value

    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setError('')
    form.reset()
    setShowToast(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setShowToast(false), 4000)
  }

  return (
    <>
      <article className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="mb-7">
          <h2 className="text-3xl font-black">Create account</h2>
          <p className="mt-2 text-sm text-gray-500">Join E-Book in a few simple steps.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="signup-name" className="mb-2 block text-sm font-semibold">
              Full name
            </label>
            <input
              id="signup-name"
              name="fullName"
              required
              type="text"
              placeholder="Muhammad Shahzaib"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-950"
            />
          </div>

          <div>
            <label htmlFor="signup-email" className="mb-2 block text-sm font-semibold">
              Email address
            </label>
            <input
              id="signup-email"
              name="email"
              required
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-950"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="signup-password" className="mb-2 block text-sm font-semibold">
                Password
              </label>
              <input
                id="signup-password"
                name="password"
                required
                minLength={6}
                type="password"
                placeholder="••••••••"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-950"
              />
            </div>

            <div>
              <label htmlFor="signup-confirm" className="mb-2 block text-sm font-semibold">
                Confirm
              </label>
              <input
                id="signup-confirm"
                name="confirm"
                required
                minLength={6}
                type="password"
                placeholder="••••••••"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-950"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <label className="flex items-start gap-3 text-sm text-gray-500">
            <input required type="checkbox" className="mt-1 h-4 w-4" />
            I agree to the Terms and Privacy Policy.
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-gray-950 py-3.5 font-semibold text-white hover:bg-gray-800"
          >
            Create Account
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-gray-400">
          <div className="h-px flex-1 bg-gray-200" />
          OR
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <p className="mt-7 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/signin" className="font-bold text-gray-950 underline">
            Sign in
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
        <span className="font-medium">Demo account created successfully!</span>
      </aside>
    </>
  )
}

export default SignUpForm
