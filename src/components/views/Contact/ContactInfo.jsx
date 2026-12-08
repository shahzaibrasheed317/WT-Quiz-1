const CONTACT_CHANNELS = [
  { label: 'Email', value: 'mshahzaibrasheed43@gmail.com' },
  { label: 'Phone', value: '+92 315 4705688' },
  { label: 'Office', value: 'Lahore, Pakistan' },
]

function ContactInfo() {
  return (
    <div className="lg:col-span-2">
      <p className="text-sm font-bold uppercase tracking-wider text-amber-700">
        Contact details
      </p>
      <h2 className="mt-2 text-3xl font-black">Let&apos;s talk</h2>
      <p className="mt-4 leading-7 text-gray-600">
        Use the form or reach us through one of the channels below.
      </p>

      <div className="mt-8 space-y-4">
        {CONTACT_CHANNELS.map((item) => (
          <article key={item.label} className="rounded-2xl border border-gray-200 p-5">
            <p className="text-xs font-bold uppercase text-gray-400">{item.label}</p>
            <p className="mt-1 font-semibold">{item.value}</p>
          </article>
        ))}
      </div>

      <aside className="mt-6 rounded-2xl bg-gray-950 p-6 text-white">
        <p className="font-bold">Support hours</p>
        <p className="mt-2 text-sm text-gray-400">Monday – Friday · 9:00 AM – 5:00 PM</p>
      </aside>
    </div>
  )
}

export default ContactInfo
