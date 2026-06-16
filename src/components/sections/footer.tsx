import { navLinks, contact } from "@/lib/site-data";
import { AnimatedLogo } from "@/components/ui/animated-logo";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black/40">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <AnimatedLogo />
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              Cutting-edge products and services to transform your business and
              drive sustainable growth through innovation and technology.
            </p>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
                Navigate
              </h4>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-white/70 transition-colors hover:text-cyan-300"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
                Contact
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li>
                  <a href={`tel:${contact.phone}`} className="hover:text-cyan-300">
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className="hover:text-cyan-300">
                    {contact.email}
                  </a>
                </li>
                <li className="text-white/50">{contact.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Veixon. All rights reserved.</p>
          <p>Innovate. Transform.</p>
        </div>
      </div>
    </footer>
  );
}
