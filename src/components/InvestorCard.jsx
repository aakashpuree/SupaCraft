import Link from 'next/link';
import Avatar from './Avatar';
import Icon from './Icon';
import { aumLabel } from '@/lib/data';

export default function InvestorCard({ inv }) {
  return (
    <Link href={`/investors/${inv.slug}`} className="inv-card">
      <Avatar src={inv.photo} fallbackSrc={inv.logo} name={inv.name} id={inv.id} size={48} />
      <div style={{ minWidth: 0, flex: 1 }}>
        <div className="inv-head">
          <span className="inv-name">{inv.name}</span>
          <span className="cchip" title={inv.country}>
            {inv.countryCode}
          </span>
          {inv.takesPitches && <span className="tag tag-ok">Takes pitches</span>}
        </div>
        <div className="inv-meta">
          <span className="row" style={{ gap: 5 }}>
            <Icon name="mapPin" size={13} />
            {inv.cityRaw ? `${inv.cityRaw}, ` : ''}
            {inv.country}
          </span>
          <span>·</span>
          <span>{inv.kind}</span>
        </div>
        {inv.themes.length > 0 && (
          <div className="inv-tags">
            {inv.themes.slice(0, 3).map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
            {inv.themes.length > 3 && <span className="tag">+{inv.themes.length - 3}</span>}
          </div>
        )}
        <div className="inv-foot">
          {aumLabel(inv) && <span className="row" style={{ gap: 5, fontWeight: 600, color: 'var(--text-3)' }}>{aumLabel(inv)}</span>}
          {inv.emails.length > 0 && (
            <span className="row" style={{ gap: 5 }}>
              <Icon name="mail" size={13} />
              Contact email
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
