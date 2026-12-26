import { useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#visit', label: 'Visit' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 w-full z-50 bg-espresso/95 text-cream flex justify-between items-center px-[6vw] py-4 font-sans">
      <div className="text-xl tracking-widest">
        The <span className="text-gold">Daily</span> Grind
      </div>
      <button
        className="hidden max-[760px]:block text-3xl bg-transparent border-none text-cream cursor-pointer"
        aria-label="Menu"
        onClick={() => setOpen(o => !o)}
      >
        ☰
      </button>
      <ul className={`flex gap-8 ${open ? 'flex flex-col absolute top-full right-0 bg-espresso/98 px-12 py-6 gap-5' : ''} ${!open && 'max-[760px]:hidden'}`}>
        {links.map(l => (
          <li key={l.href}>
            <a
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm tracking-wide hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
