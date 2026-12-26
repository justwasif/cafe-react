import { menuItems } from '../data'

export default function Menu() {
  return (
    <section id="menu" className="max-w-[1100px] mx-auto py-20 px-[6vw]">
      <h2 className="text-4xl text-center tracking-widest mb-2">Our Menu</h2>
      <div className="w-15 h-1 bg-gold mx-auto mb-4" />
      <p className="text-center text-mocha italic mb-12">Espresso, filter, and everything in between</p>
      <div className="grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
        {menuItems.map(item => (
          <div
            key={item.name}
            className="bg-white rounded-xl p-7 shadow-md border-t-4 border-gold hover:-translate-y-1.5 hover:shadow-xl transition-all"
          >
            <h3 className="flex justify-between text-lg mb-1">
              <span>{item.name}</span>
              <span className="text-accent">{item.price}</span>
            </h3>
            <p className="text-mocha text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
