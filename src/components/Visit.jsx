import { hours } from '../data'

export default function Visit() {
  return (
    <section id="visit" className="bg-espresso text-cream">
      <div className="max-w-[1100px] mx-auto py-20 px-[6vw] grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-4xl tracking-widest mb-2">Visit Us</h2>
          <div className="w-15 h-1 bg-gold mb-4" />
          <p className="italic mb-6">We would love to see you</p>
          <p>📍 128 Bean Street, Portland, OR 97205</p>
          <p className="mt-4">📞 (503) 555-0148</p>
          <p className="mt-4">✉️ hello@thedailygrind.cafe</p>
        </div>
        <div>
          <h2 className="text-4xl tracking-widest mb-2">Hours</h2>
          <div className="w-15 h-1 bg-gold mb-4" />
          {hours.map(h => (
            <div
              key={h.day}
              className={`flex justify-between py-3 border-b border-cream/15 ${h.closed ? 'text-accent italic' : ''}`}
            >
              <span>{h.day}</span>
              <span>{h.time}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
