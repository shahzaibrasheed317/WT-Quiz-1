import { useEffect } from 'react'
import ContactHero from '../views/Contact/ContactHero'
import ContactInfo from '../views/Contact/ContactInfo'
import ContactForm from '../views/Contact/ContactForm'

function Contact() {
  useEffect(() => {
    document.title = 'Contact | E-Book'
  }, [])

  return (
    <main>
      <ContactHero />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>
    </main>
  )
}

export default Contact
