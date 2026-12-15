'use client';
import dynamic from 'next/dynamic';

const FlowerApp = dynamic(() => import('@/src/components/FlowerApp'), { ssr: false });

export default function Home() {
  return (
    <main
      style={{
        margin: 0,
        height: '100dvh',
        width: '100vw',
        background: '#050205',
        overflow: 'hidden',
      }}
    >
      <FlowerApp />
    </main>
  );
}
