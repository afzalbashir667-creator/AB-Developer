import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';
export const metadata: Metadata = { title: 'AB Developer | Full-Stack Web & Mobile App Developer', description: 'Afzal Bashir — Full-Stack Web & Mobile App Developer. Building thoughtful websites, mobile applications, backend systems and practical automations.' , icons: { icon: '/ab-logo.svg' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><body><ThemeProvider><Navbar />{children}<Footer /></ThemeProvider></body></html>;
}
