import Link from 'next/link';
import Logo from './Logo';
import Icon from './Icon';
import { stats } from '@/lib/data';
import { GITHUB_URL } from '@/lib/site';

export default function Footer() {
  const s = stats();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="stack">
            <Logo size={26} />
            <p className="sub" style={{ maxWidth: 340 }}>
              {s.total} investors in {s.countries} countries — free for everyone, forever.
            </p>
            <a href="/data/investors-full-information.csv" className="link-arrow" download>
              Download the full dataset
              <Icon name="download" size={14} />
            </a>
            <a href={GITHUB_URL} className="link-arrow" target="_blank" rel="noopener noreferrer">
              <Icon name="star" size={14} />
              Star SupaCraft on GitHub
            </a>
          </div>
          <div>
            <h4>Explore</h4>
            <div className="footer-links">
              <Link href="/find">Find investors</Link>
              <Link href="/countries">Countries</Link>
              <Link href="/data">Data analysis</Link>
              <Link href="/faq">Q&amp;A</Link>
            </div>
          </div>
          <div>
            <h4>Open data &amp; code</h4>
            <div className="footer-links">
              <a href="/data/investors-full-information.csv" download>
                investors CSV
              </a>
              <a href="/data/investors-full-information.json" download>
                investors JSON
              </a>
              <a href="/data/investors.json" download>
                app dataset JSON
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                GitHub repository
              </a>
              <a href="/llms.txt">llms.txt</a>
              <a href="/sitemap.xml">sitemap.xml</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © 2026 SupaCraft · {s.total} investors in {s.countries} countries
          </span>
          <span>Sources include public directories and hand-checking — always verify details on the investor&apos;s own site before reaching out.</span>
        </div>
      </div>
    </footer>
  );
}
