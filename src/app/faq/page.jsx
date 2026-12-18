import Link from 'next/link';
import Blobs from '@/components/Blobs';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import ShareButtons from '@/components/ShareButtons';
import Icon from '@/components/Icon';
import { faqs, faqJsonLd } from '@/lib/faq';
import { pageMetadata, SITE_URL, GITHUB_URL } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Investor Q&A — startup funding questions answered',
  description:
    'Answers to common startup fundraising questions: how to find investors, contact VCs and angel investors, filter by stage and sector, download the free investor list, and run SupaCraft locally.',
  path: '/faq',
  image: '/og-faq.png',
  imageAlt: 'SupaCraft Q&A — investor and startup funding questions answered',
  keywords: [
    'how to find investors',
    'startup funding FAQ',
    'investor questions',
    'how to contact investors',
    'angel investors',
    'venture capital',
    'startup fundraising',
    'free investor list',
    'SupaCraft Q&A',
  ],
});

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Q&A', item: `${SITE_URL}/faq` },
  ],
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd} />

      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <Blobs variant="top" />
        <div
          className="container"
          style={{ position: 'relative', zIndex: 1, paddingTop: 'clamp(40px, 6vw, 72px)', paddingBottom: 'var(--sp-8)' }}
        >
          <h1>Investor Q&amp;A for founders</h1>
          <p className="sub" style={{ marginTop: 'var(--sp-4)', maxWidth: 640 }}>
            How to find investors for your startup, contact them, use the free dataset and run SupaCraft
            locally — answered in plain language.
          </p>
          <div className="row" style={{ marginTop: 'var(--sp-6)', gap: 'var(--sp-5)' }}>
            <Link className="btn btn-primary" href="/find">
              <Icon name="search" size={15} />
              Find investors
            </Link>
            <ShareButtons
              url={`${SITE_URL}/faq`}
              title="Investor Q&A for founders — SupaCraft"
              compact
            />
          </div>
        </div>
      </section>

      <FaqSection
        items={faqs}
        title="Everything founders ask about finding investors"
        sub="Search-optimised answers about startup funding, investor outreach and the SupaCraft dataset."
      />

      <section className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="card-grad-border card-pad-lg" style={{ display: 'grid', gap: 'var(--sp-5)', justifyItems: 'start' }}>
            <h2 style={{ maxWidth: 620 }}>Still have a question? The code and data are open.</h2>
            <p className="sub" style={{ maxWidth: 560 }}>
              Open an issue or pull request on GitHub to correct investor data, suggest a question or
              improve SupaCraft. Starring the repository helps more founders find it.
            </p>
            <div className="row">
              <a className="btn btn-primary btn-lg" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                <Icon name="star" size={16} />
                Star on GitHub
              </a>
              <Link className="btn btn-ghost btn-lg" href="/data">
                Explore the data
                <Icon name="arrowRight" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
