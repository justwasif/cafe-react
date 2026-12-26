export default function About() {
  return (
    <section id="about" className="max-w-[1100px] mx-auto py-20 px-[6vw]">
      <h2 className="text-4xl text-center tracking-widest mb-2">About Us</h2>
      <div className="w-15 h-1 bg-gold mx-auto mb-4" />
      <p className="text-center text-mocha italic mb-12">Roasting in the heart of the city since 2012</p>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80"
          alt="Our cozy cafe interior"
          className="w-full rounded-lg shadow-xl"
        />
        <div className="space-y-4">
          <p>
            We started as a single espresso machine in a converted bookshop, and we have grown
            into the neighborhood's favorite living room — but the philosophy has not changed:
            source great beans, roast them with care, and treat every cup like it is for a friend.
          </p>
          <p>
            Our beans come from small farms we visit every year, our pastries are baked at 5 a.m.
            every morning, and our baristas know the regulars' orders by heart. Come by once and
            you are a guest; come by twice and you are family.
          </p>
        </div>
      </div>
    </section>
  )
}
