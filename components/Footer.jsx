import Link from "next/link";
import Container from "./container";
import { ShieldCheck } from "lucide-react";
import Brand from "./brand";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "About me", href: "/about" },
    { label: "Contact", href: "mailto:rimu_mutasim@yahoo.com" },
    { label: "Privacy", href: "/privacy-policy" },
    {
      label: "GitHub",
      href: "https://github.com/rimu-7/shtext",
      external: true,
    },
  ];

  return (
    <footer className="border-t mt-auto py-8 text-sm">
      <Container>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          {/* Brand */}
          <div className="space-y-1">
            <Brand />
            <p className="text-xs text-muted-foreground">
              Secure. Encrypted. Transient pastebin for secrets.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-4 text-xs font-medium text-muted-foreground">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                className="hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
