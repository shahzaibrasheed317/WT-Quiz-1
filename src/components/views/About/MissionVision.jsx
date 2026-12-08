function MissionVision() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-gray-200 p-8">
          <p className="text-sm font-bold text-amber-700">01 — MISSION</p>
          <h2 className="mt-3 text-2xl font-black">Make reading easier to start.</h2>
          <p className="mt-3 text-gray-600">
            We want the path from “I want to read” to “I found something” to feel effortless.
          </p>
        </article>

        <article className="rounded-3xl bg-gray-950 p-8 text-white">
          <p className="text-sm font-bold text-amber-300">02 — VISION</p>
          <h2 className="mt-3 text-2xl font-black">A library that feels personal.</h2>
          <p className="mt-3 text-gray-400">
            A focused digital home where readers can explore, save, and return to books they love.
          </p>
        </article>
      </div>
    </section>
  )
}

export default MissionVision
