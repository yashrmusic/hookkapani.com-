'use client';

import Image from 'next/image';
import Link from 'next/link';
import { artworks } from '@/data/artworks';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { AutoPrint } from '@/components/auto-print';
import { artworkAlt } from '@/lib/seo';
import { artworkUrl } from '@/lib/artwork-utils';

function PortfolioInner() {
  const searchParams = useSearchParams();
  const isPrintMode = searchParams.get('print') === 'true';
  const isCaptureMode = searchParams.get('capture') === 'true';

  return <PortfolioBody isPrintMode={isPrintMode} isCaptureMode={isCaptureMode} />;
}

function PortfolioBody({ isPrintMode, isCaptureMode }: { isPrintMode: boolean; isCaptureMode: boolean }) {
  return (
    <div className="min-h-screen bg-white text-black font-sans p-8 md:p-16 print:p-0">
      {!isCaptureMode && <AutoPrint />}
      <div className="h-screen flex flex-col justify-between items-start border-b-2 border-black pb-8 mb-16 break-after-page section-page">
        <div className="mt-20">
          <h1 className="mb-4">
            <Image
              src="/images/hookkapani-logo-red.png"
              alt="Hookkapani"
              width={1119}
              height={246}
              priority
              className="h-24 md:h-32 w-auto"
            />
            <span className="sr-only"> — Hookkapani Studio portfolio of selected works</span>
          </h1>
          <p className="text-4xl font-light tracking-widest uppercase">Hookkapani Studio</p>
        </div>

        <div className="w-full flex justify-between items-end text-sm uppercase tracking-wider">
          <div>
            <p>New Delhi, India</p>
          </div>
          <div className="text-right">
            <p>Selected Works</p>
            <p>Portfolio Vol. 1</p>
          </div>
        </div>
      </div>

      <div className="mb-16 max-w-2xl break-after-auto section-page">
        <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-cormorant-garamond), serif' }}>Manifesto</h2>
        <p className="text-lg leading-relaxed text-gray-800 mb-4 font-serif">
          We are a kinetic sculpture studio working at the intersection of industrial materials,
          mechanical motion and temporal transformation. Our work seeks the rhythm within the
          static, creating objects that breathe, move and evolve.
        </p>
      </div>

      <div className="columns-1 md:columns-2 gap-8 space-y-8 artwork-grid">
        {artworks.map((artwork) => (
          <div key={artwork.id} className="break-inside-avoid-page mb-12 group artwork-item">
            <div className="relative mb-4 w-full" style={{ aspectRatio: artwork.aspectRatio }}>
              <Image
                src={artwork.imageUrl}
                alt={artworkAlt(artwork)}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
                quality={90}
                loading={isPrintMode ? "eager" : "lazy"}
                priority={isPrintMode}
              />
            </div>

            <div className="border-t border-black pt-3">
              <h3 className="text-xl font-bold uppercase" style={{ fontFamily: 'var(--font-cormorant-garamond), serif' }}>
                <Link href={artworkUrl(artwork)}>{artwork.title}</Link>
              </h3>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide text-xs mb-2">{artwork.category} · {artwork.materials.join(', ')}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 pt-12 border-t-2 border-black break-before-page flex flex-col items-center justify-center text-center h-[50vh] section-page">
        <Image
          src="/images/hookkapani-logo-red.png"
          alt="Hookkapani"
          width={1119}
          height={246}
          className="h-20 md:h-24 w-auto mb-8"
        />
        <p className="text-xl mb-2 font-serif">contact@hookkapani.com</p>
        <p className="text-xl font-serif">+91-9540026221</p>
        <p className="mt-12 text-sm text-gray-600 uppercase tracking-widest">© Hookkapani Studio</p>
      </div>

      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            background: white !important;
            color: black !important;
            -webkit-print-color-adjust: exact;
          }
          .artwork-grid {
             display: block !important;
             columns: 1 !important;
          }
          .artwork-item {
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            height: 100vh !important;
            page-break-after: always !important;
            break-after: page !important;
            margin: 0 !important;
            padding: 20mm !important;
            box-sizing: border-box !important;
            overflow: hidden !important;
          }
          .artwork-item .relative {
            max-height: 65vh !important;
            margin-bottom: 2rem !important;
          }
          .section-page {
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            height: 100vh !important;
            page-break-after: always !important;
            break-after: page !important;
            margin: 0 !important;
            padding: 20mm !important;
            box-sizing: border-box !important;
            overflow: hidden !important;
          }
           /* Hide specific elements */
          .print\\:hidden {
            display: none !important;
          }
           /* Remove header/footer timestamps provided by browser if possible */
          header, footer { display: none !important; }
        }
      `}</style>

      {/* Floating Download Button */}
      <a
        href="/portfolio.pdf"
        download="Hookkapani_Portfolio.pdf"
        className="fixed bottom-8 right-8 bg-black text-white px-6 py-4 rounded-full print:hidden z-50 hover:bg-neutral-800 transition-all shadow-2xl font-bold uppercase tracking-widest text-sm flex items-center gap-3 border border-white/10 group active:scale-95"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="group-hover:translate-y-0.5 transition-transform"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Download Portfolio
      </a>
    </div >
  );
}

export default function PortfolioContent() {
  return (
    // The fallback is what gets prerendered, so it carries the full catalogue
    // (crawlers see every work); print/capture flags apply after hydration.
    <Suspense fallback={<PortfolioBody isPrintMode={false} isCaptureMode />}>
      <PortfolioInner />
    </Suspense>
  );
}
