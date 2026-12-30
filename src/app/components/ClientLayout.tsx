'use client';

import Link from "next/link";
import { ThemeProvider } from "./ThemeProvider";
import Header from "./global/Header";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Define links array to ensure consistency
  const socialLinks = [
    { href: "https://www.linkedin.com/in/alex-labuda", label: "LinkedIn" },
    { href: "https://github.com/alexlabuda", label: "GitHub" },
    { href: "mailto:alexlabuda@gmail.com", label: "Email" }
  ];

  return (
    <ThemeProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="border-t border-rule py-10 text-base">
          <div className="page-width flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-serif text-xl font-semibold tracking-tight">Alex Labuda</p>
              <p className="text-muted">Data Scientist, Marketing Science</p>
              <p className="mt-4 text-muted">© Alex Labuda. All rights reserved.</p>
            </div>
            <ul className="flex gap-6">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
} 