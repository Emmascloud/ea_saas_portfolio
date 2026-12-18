import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Emmanuel Adeoba | Full-Stack Software Engineer', description: 'Portfolio of Emmanuel Adeoba — full-stack software engineer building useful digital products, SaaS platforms and AI-powered tools.', applicationName: 'Emmanuel Adeoba Portfolio', openGraph: { title: 'Emmanuel Adeoba | Full-Stack Software Engineer', description: 'Building purposeful software, SaaS platforms and AI-powered products.', type: 'website' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
