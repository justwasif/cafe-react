export default function Hero() {
  return (
    <header
      className="h-screen flex flex-col justify-center items-center text-center text-cream px-4"
      style={{
        background:
          'linear-gradient(rgba(30,20,14,.65), rgba(30,20,14,.75)), url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80") center/cover',
      }}
    >
      <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] tracking-[4px] mb-4">The Daily Grind</h1>
      <p className="text-xl italic max-w-xl mb-8">
        Small-batch roasts, warm pastries, and a corner seat that is always yours.
      </p>
      <a
        href="#menu"
        className="inline-block bg-gold text-espresso no-underline rounded-full px-9 py-3 font-bold tracking-wide hover:bg-accent hover:-translate-y-0.5 transition-all"
      >
        See the Menu
      </a>
    </header>
  )
}
