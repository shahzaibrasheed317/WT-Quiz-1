import { useEffect } from 'react'
import SignInForm from '../views/SignIn/SignInForm'

function SignIn() {
  useEffect(() => {
    document.title = 'Sign In | E-Book'
  }, [])

  return (
    <main className="min-h-[calc(100vh-160px)] bg-gray-50 py-16">
      <section className="mx-auto grid max-w-5xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <article className="hidden lg:block">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
            E-BOOK
          </span>
          <h1 className="mt-5 text-5xl font-black tracking-tight">
            Your reading space,
            <br />
            all in one place.
          </h1>
          <p className="mt-5 max-w-md leading-7 text-gray-600">
            Sign in to continue exploring books and keep your reading experience organized.
          </p>
          <div className="mt-8 space-y-3 text-sm text-gray-600">
            <p>✓ Simple and clean library</p>
            <p>✓ Easy book discovery</p>
            <p>✓ Responsive on every screen</p>
          </div>
        </article>

        <SignInForm />
      </section>
    </main>
  )
}

export default SignIn
