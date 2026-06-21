function App() {
  return (
    <div className="min-h-screen bg-[#0f0d2e] text-white scroll-smooth">
      <nav className="sticky top-0 z-50 flex items-center justify-between bg-[#0f0d2e]/90 px-8 py-6 backdrop-blur">
        <h1 className="text-2xl font-bold">Vypha Web Studio</h1>

        <div className="hidden md:flex gap-6 text-sm text-gray-300">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#portfolio" className="hover:text-white">Portfolio</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </nav>

      <section id="home" className="px-8 py-28 text-center">
        <p className="mb-4 text-purple-300">AI-Powered Web Solutions</p>

        <h2 className="mx-auto max-w-5xl text-5xl font-bold leading-tight md:text-7xl">
          Websites that help businesses grow online
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-gray-300">
          We build modern websites for homestays, restaurants, cafés, salons,
          and small businesses in Malaysia.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="rounded-xl bg-purple-600 px-6 py-3 font-semibold hover:bg-purple-500 duration-300"
          >
            Start Your Project
          </a>

          <a
            href="#portfolio"
            className="rounded-xl border border-purple-400 px-6 py-3 font-semibold hover:bg-purple-500 duration-300"
          >
            View Portfolio
          </a>
        </div>
      </section>

      <section id="services" className="px-8 py-24 bg-[#15133a]">
        <h2 className="text-4xl font-bold text-center mb-4">Our Services</h2>
        <p className="text-center text-gray-300 mb-16">
          Simple, modern and business-focused websites.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#1d1a4a] p-8 rounded-3xl hover:scale-105 duration-300">
            <h3 className="text-2xl font-bold mb-4">Restaurant Website</h3>
            <p className="text-gray-300">
              Online menu, WhatsApp ordering, promotions and reservation system.
            </p>
          </div>

          <div className="bg-[#1d1a4a] p-8 rounded-3xl hover:scale-105 duration-300">
            <h3 className="text-2xl font-bold mb-4">Homestay Website</h3>
            <p className="text-gray-300">
              Gallery, facilities, pricing, location map and WhatsApp booking.
            </p>
          </div>

          <div className="bg-[#1d1a4a] p-8 rounded-3xl hover:scale-105 duration-300">
            <h3 className="text-2xl font-bold mb-4">Business Website</h3>
            <p className="text-gray-300">
              Professional company profile website for small businesses and SMEs.
            </p>
          </div>
        </div>
      </section>

      <section id="portfolio" className="px-8 py-24">
        <h2 className="text-4xl font-bold text-center mb-4">Portfolio</h2>
        <p className="text-center text-gray-300 mb-16">
          Demo projects that show what we can build.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#1d1a4a] p-8 rounded-3xl hover:scale-105 duration-300">
            <p className="mb-4 text-purple-300">Homestay Website</p>
            <h3 className="text-2xl font-bold mb-4">Kota Seribong Homestay</h3>
            <p className="text-gray-300">
              Modern homestay website with gallery, facilities, location and WhatsApp booking.
            </p>
          </div>

          <div className="bg-[#1d1a4a] p-8 rounded-3xl hover:scale-105 duration-300">
            <p className="mb-4 text-purple-300">Restaurant Website</p>
            <h3 className="text-2xl font-bold mb-4">Xiao Zhou Xiang Guo</h3>
            <p className="text-gray-300">
              Restaurant menu website with food menu, pricing and online ordering.
            </p>
          </div>

          <div className="bg-[#1d1a4a] p-8 rounded-3xl hover:scale-105 duration-300">
            <p className="mb-4 text-purple-300">Business Website</p>
            <h3 className="text-2xl font-bold mb-4">SME Business Demo</h3>
            <p className="text-gray-300">
              Clean and professional website for growing local businesses.
            </p>
          </div>
        </div>
      </section>

      <section id="pricing" className="px-8 py-24 bg-[#15133a]">
        <h2 className="text-4xl font-bold text-center mb-4">Pricing Packages</h2>
        <p className="text-center text-gray-300 mb-16">
          Affordable website packages for Malaysian businesses.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#1d1a4a] p-8 rounded-3xl hover:scale-105 duration-300">
            <h3 className="text-2xl font-bold mb-4">Starter</h3>
            <p className="text-4xl font-bold text-purple-300 mb-6">RM399</p>
            <ul className="space-y-3 text-gray-300">
              <li>✓ 1–3 pages</li>
              <li>✓ Mobile friendly</li>
              <li>✓ WhatsApp button</li>
              <li>✓ Basic contact section</li>
            </ul>
          </div>

          <div className="bg-purple-600 p-8 rounded-3xl hover:scale-105 duration-300">
            <p className="mb-3 text-sm font-bold text-purple-100">MOST POPULAR</p>
            <h3 className="text-2xl font-bold mb-4">Business</h3>
            <p className="text-4xl font-bold mb-6">RM699</p>
            <ul className="space-y-3 text-purple-100">
              <li>✓ 5 pages</li>
              <li>✓ Gallery section</li>
              <li>✓ Google Maps</li>
              <li>✓ Contact form</li>
              <li>✓ Basic SEO</li>
            </ul>
          </div>

          <div className="bg-[#1d1a4a] p-8 rounded-3xl hover:scale-105 duration-300">
            <h3 className="text-2xl font-bold mb-4">Premium</h3>
            <p className="text-4xl font-bold text-purple-300 mb-6">RM1499</p>
            <ul className="space-y-3 text-gray-300">
              <li>✓ Booking system</li>
              <li>✓ Admin dashboard</li>
              <li>✓ Database setup</li>
              <li>✓ Advanced features</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="px-8 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">About Vypha Web Studio</h2>

          <p className="text-gray-300 text-lg leading-8">
            Vypha Web Studio helps Malaysian businesses establish their online
            presence. We specialize in websites for homestays, restaurants,
            cafés, beauty salons, and small businesses. Our mission is to deliver
            modern and affordable web solutions that help businesses grow and
            attract more customers.
          </p>
        </div>
      </section>

      <section className="px-8 py-24 bg-[#15133a]">
        <h2 className="text-4xl font-bold text-center mb-16">Testimonials</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#1d1a4a] p-8 rounded-3xl">
            <p className="text-purple-300 mb-4">★★★★★</p>
            <p className="text-gray-300 mb-6">
              “Professional and clean website design. Very suitable for homestay owners.”
            </p>
            <h3 className="font-bold">Kota Seribong Homestay</h3>
          </div>

          <div className="bg-[#1d1a4a] p-8 rounded-3xl">
            <p className="text-purple-300 mb-4">★★★★★</p>
            <p className="text-gray-300 mb-6">
              “Customers can view menu and order more easily through WhatsApp.”
            </p>
            <h3 className="font-bold">Xiao Zhou Xiang Guo</h3>
          </div>

          <div className="bg-[#1d1a4a] p-8 rounded-3xl">
            <p className="text-purple-300 mb-4">★★★★★</p>
            <p className="text-gray-300 mb-6">
              “Affordable, modern and fast website service for small businesses.”
            </p>
            <h3 className="font-bold">Business Client</h3>
          </div>
        </div>
      </section>

      <section id="faq" className="px-8 py-24">
        <h2 className="text-4xl font-bold text-center mb-16">FAQ</h2>

        <div className="mx-auto max-w-3xl space-y-6">
          <div className="bg-[#1d1a4a] p-6 rounded-2xl">
            <h3 className="font-bold mb-2">How long does a website take?</h3>
            <p className="text-gray-300">
              A simple website usually takes 3–7 days depending on the content.
            </p>
          </div>

          <div className="bg-[#1d1a4a] p-6 rounded-2xl">
            <h3 className="font-bold mb-2">Do I need to buy a domain first?</h3>
            <p className="text-gray-300">
              No. We can start with a free preview link first, then add a domain later.
            </p>
          </div>

          <div className="bg-[#1d1a4a] p-6 rounded-2xl">
            <h3 className="font-bold mb-2">Can you build booking systems?</h3>
            <p className="text-gray-300">
              Yes. Booking systems, admin panels and databases are available in the Premium package.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="px-8 py-24 bg-[#15133a]">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Build Your Website</h2>

          <p className="text-gray-300 mb-10">
            Contact us today and bring your business online.
          </p>

          <a
            href="https://wa.me/60169306966"
            target="_blank"
            className="bg-purple-600 px-8 py-4 rounded-full text-white font-semibold hover:bg-purple-500 duration-300 inline-block"
          >
            WhatsApp Us
          </a>
        </div>
      </section>

      <a
        href="https://wa.me/60169306966"
        target="_blank"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-green-500 px-5 py-4 font-bold text-white shadow-xl hover:scale-110 duration-300"
      >
        WhatsApp
      </a>
    </div>
  )
}

export default App