import { MapPin, Clock, Phone, Instagram, MessageCircle, Navigation } from 'lucide-react';
import { Reveal } from './Reveal';
import { WHATSAPP, PHONE, MAPS, INSTAGRAM } from '../data';

export default function Contact() {
  const cards = [
    { icon: MapPin, title: 'Visit Us', lines: ['Shop No. 12, Kharadi', 'Pune, Maharashtra 411014'], href: MAPS, cta: 'Get Directions' },
    { icon: Clock, title: 'Open Hours', lines: ['Everyday', '4:00 PM – 12:00 AM'] },
    { icon: Phone, title: 'Call Us', lines: ['+91 99999 88888', 'Quick reservations'], href: PHONE, cta: 'Call Now' },
    { icon: Instagram, title: 'Follow', lines: ['@thejamuncafe', 'Daily drops & offers'], href: INSTAGRAM, cta: 'Open Instagram' },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-jamun-deep">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center">
          <p className="text-xs tracking-[0.35em] uppercase text-lime mb-3">Come Say Hi</p>
          <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold text-cream">
            Find <span className="italic text-lime">Us</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="relative h-[360px] lg:h-full min-h-[360px] overflow-hidden rounded-3xl glass-light">
              <iframe
                title="The Jamun Cafe location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=73.93%2C18.55%2C73.96%2C18.57&layer=mapnik&marker=18.56%2C73.945"
                className="absolute inset-0 h-full w-full"
                style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg)' }}
                loading="lazy"
              />
              <a href={MAPS} target="_blank" rel="noreferrer" className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-jamun-deep">
                <Navigation className="w-4 h-4" /> Open in Google Maps
              </a>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl glass-light p-6 flex flex-col">
                  <div className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-berry to-jamun">
                    <c.icon className="w-5 h-5 text-cream" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-cream">{c.title}</h3>
                  {c.lines.map((l) => <p key={l} className="text-cream/60 text-sm">{l}</p>)}
                  {c.href && (
                    <a href={c.href} target="_blank" rel="noreferrer" className="mt-auto pt-4 text-sm font-semibold text-lime hover:underline">{c.cta} →</a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-3xl bg-[#25D366] p-6 text-jamun-deep lift">
              <div>
                <div className="font-display text-2xl font-bold text-white">WhatsApp Us</div>
                <div className="text-white/90 text-sm">Order or ask anything, instantly</div>
              </div>
              <MessageCircle className="w-10 h-10 text-white" />
            </a>
            <a href={MAPS} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-3xl bg-gradient-to-br from-lime to-lime-deep p-6 text-jamun-deep lift">
              <div>
                <div className="font-display text-2xl font-bold">Get Directions</div>
                <div className="text-jamun-deep/70 text-sm">Navigate straight to Kharadi</div>
              </div>
              <Navigation className="w-10 h-10" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
