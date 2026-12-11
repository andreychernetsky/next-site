import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getLessons, getModules, getSite } from '@/lib/content';

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = getSite();
  return {
    metadataBase: new URL('https://gitaramania.by'),
    title: {
      default: meta.title,
      template: `%s — ${meta.title}`,
    },
    description: meta.subtitle,
    openGraph: {
      type: 'website',
      locale: 'ru_RU',
      siteName: meta.title,
      title: meta.title,
      description: meta.subtitle,
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: meta.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.subtitle,
      images: ['/og.jpg'],
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const { meta } = getSite();
  const lessons = getLessons();
  const modulesWithLessons = new Set(lessons.map((lesson) => lesson.module));
  const modules = getModules()
    .filter((module) => modulesWithLessons.has(module.number))
    .map((module) => ({ number: module.number, title: module.title }));

  return (
    <html lang="ru">
      <body>
        <a className="skip" href="#main">
          Перейти к содержанию
        </a>
        <Header meta={meta} modules={modules} />
        <main id="main">{children}</main>
        <Footer meta={meta} />
      </body>
    </html>
  );
}
