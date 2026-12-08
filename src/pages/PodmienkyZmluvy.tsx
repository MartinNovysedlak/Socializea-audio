import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import { Button } from '@/components/ui/button';
import { BookOpen, Download } from 'lucide-react';
import guide from '@/content/informacie-k-prenajmu-techniky-2026-12-08.txt?raw';

const path = '/podmienky-zmluvy/2026-12-08';
const pdfPath = '/dokumenty/informacie-k-prenajmu-techniky-2026-12-08.pdf';
const [header, ...paragraphs] = guide.trim().split(/\r?\n\r?\n/);
const [title, , date] = header.split(/\r?\n/);
const sectionHeading = /^(?:\d+\. |Vzor oznámenia o odstúpení$|Právne odkazy$)/u;

const PodmienkyZmluvy = () => (
  <>
    <SeoHead
      path={path}
      breadcrumbs={[
        { name: 'Domov', path: '/' },
        { name: 'Informácie k prenájmu', path },
      ]}
    />

    <main className="min-h-screen bg-[#020721]">
      <Navbar />
      <div className="container mx-auto px-4 pb-16 pt-36 md:pb-24">
        <article className="mx-auto max-w-3xl space-y-8">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#BD20D3]/30 bg-[#BD20D3]/10 text-[#BD20D3]">
              <BookOpen size={20} aria-hidden="true" />
            </div>
            <h1 className="text-3xl font-extrabold text-white sm:text-4xl">{title}</h1>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
            <p className="text-sm text-gray-400">{date}</p>
            <Button asChild className="bg-[#BD20D3] text-white hover:bg-[#A31CB6]">
              <a href={pdfPath} download>
                <Download aria-hidden="true" />
                Stiahnuť PDF
              </a>
            </Button>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-gray-300 md:text-base md:leading-relaxed">
            {paragraphs.map((paragraph) => {
              if (sectionHeading.test(paragraph)) {
                return <h2 key={paragraph} className="text-xl font-bold text-white">{paragraph}</h2>;
              }

              const [label, url] = paragraph.split(/\r?\n/);
              if (url?.startsWith('https://')) {
                return (
                  <p key={paragraph}>
                    <a href={url} className="text-[#e48bf2] underline underline-offset-4 hover:text-white">
                      {label}
                    </a>
                  </p>
                );
              }

              return <p key={paragraph} className="whitespace-pre-line">{paragraph}</p>;
            })}
          </div>
        </article>
      </div>
      <Footer />
    </main>
  </>
);

export default PodmienkyZmluvy;
