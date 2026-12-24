import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import Home from '@/views/Home';

type Props = {
  params: Promise<{ locale: string }>;
};

async function HomeContent({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <Home />;
}

export default function HomePage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <HomeContent params={params} />
    </Suspense>
  );
}
