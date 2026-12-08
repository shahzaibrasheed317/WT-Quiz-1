import { useState } from 'react'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/myekgrjb'

function ContactForm() {
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('submitting')

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })

      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="lg:col-span-3">
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-7">
          <h2 className="text-2xl font-black">Send a message</h2>
          <p className="mt-1 text-sm text-gray-500">
            Fill out the form below to get in touch with our team.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-950"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                Email
              </label>
              <input
                id="email"
                name="email"
                required
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-950"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="mb-2 block text-sm font-semibold">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              required
              type="text"
              placeholder="How can we help?"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-950"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-semibold">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows="6"
              placeholder="Write your message..."
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-950"
            />
          </div>

          <label className="flex items-start gap-3 text-sm text-gray-500">
            <input required type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300" />
            I agree to be contacted about my message.
          </label>

          {status === 'success' && (
            <p className="rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
              Message sent successfully! We&apos;ll get back to you soon.
            </p>
          )}

          {status === 'error' && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              Something went wrong sending your message. Please try again.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full rounded-xl bg-gray-950 px-6 py-3.5 font-semibold text-white hover:bg-gray-800 disabled:opacity-60"
          >
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default ContactForm
