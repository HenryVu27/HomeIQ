import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-xs text-muted-foreground leading-relaxed text-center sm:text-left">
            Not financial advice. HomeIQ provides informational analysis only.
            Consult a qualified professional before making financial decisions.
          </p>
          <nav className="flex items-center gap-4">
            {footerLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; 2026 HomeIQ. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
