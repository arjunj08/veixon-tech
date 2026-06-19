import { navLinks, contact } from "@/lib/site-data";
import { Logo } from "@/components/ui/logo";
import { SocialIcons } from "@/components/ui/social-icons";

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Intelligent products that move businesses forward — from first
              idea to launch.
            </p>
            <div className="mt-6">
              <SocialIcons />
            </div>
          </div>

          <div className="flex flex-col gap-12 sm:flex-row sm:gap-20">
            <div>
              <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Navigate
              </h4>
              <ul className="mt-4 space-y-3">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Contact
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li>
                  <a href={`tel:${contact.phone}`} className="hover:text-foreground">
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-foreground"
                  >
                    {contact.email}
                  </a>
                </li>
                <li>{contact.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Veixon. All rights reserved.</p>
          <p>Build what&apos;s next.</p>
        </div>
      </div>
    </footer>
  );
}
