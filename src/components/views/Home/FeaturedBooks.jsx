import { useState } from 'react'
import { Link } from 'react-router-dom'

const FEATURED_BOOKS = [
  {
    number: '01',
    title: 'Atomic Habits',
    author: 'James Clear',
    coverClass: 'bg-gray-950 text-white',
    numberClass: 'text-gray-400',
    summary:
      'An actionable guide to building good habits, breaking bad ones, and mastering tiny behaviors that lead to remarkable results.',
  },
  {
    number: '02',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    coverClass: 'bg-amber-100',
    numberClass: 'text-gray-500',
    summary:
      'A timeless fable about following your personal legend, listening to your heart, and finding treasure along the journey.',
  },
  {
    number: '03',
    title: 'The Hobbit',
    author: 'J. R. R. Tolkien',
    coverClass: 'bg-gray-200',
    numberClass: 'text-gray-500',
    summary:
      'Join Bilbo Baggins on an unexpected adventure across Middle-earth filled with dragons, riddles, and courage.',
  },
  {
    number: '04',
    title: 'Deep Work',
    author: 'Cal Newport',
    coverClass: 'bg-orange-100',
    numberClass: 'text-gray-500',
    summary:
      'Practical rules for cultivating focused success in a distracted world and producing meaningful work at your peak.',
  },
]

function FeaturedBooks() {
  const [selectedBook, setSelectedBook] = useState(null)

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wider text-amber-700">
            Featured books
          </p>
          <h2 className="mt-2 text-3xl font-black">A few good reads</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_BOOKS.map((book) => (
            <article
              key={book.number}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className={`h-52 p-6 ${book.coverClass}`}>
                <span className={`text-xs uppercase tracking-widest ${book.numberClass}`}>
                  {book.number}
                </span>
                <h3 className="mt-16 text-2xl font-black">{book.title}</h3>
              </div>
              <div className="p-5">
                <p className="text-sm text-gray-500">{book.author}</p>
                <button
                  type="button"
                  onClick={() => setSelectedBook(book)}
                  className="mt-4 w-full rounded-lg bg-gray-100 py-2 text-sm font-semibold hover:bg-gray-200"
                >
                  Preview
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  BOOK {selectedBook.number}
                </span>
                <h3 className="mt-3 text-2xl font-black text-gray-950">{selectedBook.title}</h3>
                <p className="text-sm text-gray-500">by {selectedBook.author}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                aria-label="Close preview"
                className="rounded-lg border border-gray-200 px-2.5 py-1 text-sm font-semibold text-gray-600 hover:bg-gray-100"
              >
                ✕
              </button>
            </div>
            <p className="mt-4 text-sm leading-6 text-gray-600">{selectedBook.summary}</p>
            <div className="mt-6 flex gap-3">
              <Link
                to="/signup"
                className="flex-1 rounded-xl bg-gray-950 py-2.5 text-center text-sm font-semibold text-white hover:bg-gray-800"
              >
                Start Reading
              </Link>
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-semibold hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default FeaturedBooks
