import type { Metadata } from "next";
import "./globals.css";

const sansFont =
  "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

export const metadata: Metadata = {
  title: "Adeoba Emmanuel Tosin | Full-Stack SaaS Engineer",
  description:
    "Full-Stack SaaS Engineer building scalable backend systems with Django and production-ready frontend architecture using Next.js.",
  keywords: [
    "Full Stack Developer",
    "SaaS Engineer",
    "Next.js Developer",
    "Django Developer",
    "React Developer",
    "Portfolio",
  ],
  authors: [{ name: "Adeoba Emmanuel Tosin" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className="bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white min-h-screen antialiased"
        style={{ fontFamily: sansFont }}
      >
        {/* Top Navigation */}
        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-6 md:px-20 py-4 flex justify-between items-center">
            <h1 className="font-bold text-lg tracking-wide">
              Emmanuel Tosin
            </h1>
            <nav className="hidden md:flex gap-8 text-slate-300 text-sm">
              <a href="#projects" className="hover:text-white transition">
                Projects
              </a>
              <a href="#contact" className="hover:text-white transition">
                Contact
              </a>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="pt-24">{children}</main>

        {/* Footer */}
        <footer className="border-t border-slate-800 mt-20">
          <div className="max-w-6xl mx-auto px-6 md:px-20 py-10 text-center text-slate-400 text-sm">
            <p>© {new Date().getFullYear()} Adeoba Emmanuel Tosin.</p>
            <p className="mt-2">
              Built with Next.js, React & Django.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}