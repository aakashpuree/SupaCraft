import Link from 'next/link';
import Blobs from '@/components/Blobs';
import Icon from '@/components/Icon';

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
      <Blobs variant="top" />
      <div className="container center" style={{ position: 'relative', zIndex: 1, paddingBlock: 'var(--sp-13)' }}>
        <h1>Nothing here</h1>
        <p className="sub" style={{ margin: 'var(--sp-5) auto', maxWidth: 420 }}>
          That page or investor doesn&apos;t exist — the list has 1,184 investors, and this isn&apos;t one of them.
        </p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <Link className="btn btn-primary btn-lg" href="/find">
            <Icon name="search" size={16} />
            Browse all investors
          </Link>
          <Link className="btn btn-ghost btn-lg" href="/">
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}