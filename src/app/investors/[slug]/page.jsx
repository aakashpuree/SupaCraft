import Link from 'next/link';
import { notFound } from 'next/navigation';
import Avatar from '@/components/Avatar';
import Icon from '@/components/Icon';
import InvestorCard from '@/components/InvestorCard';
import Blobs from '@/components/Blobs';
import JsonLd from '@/components/JsonLd';
import ShareButtons from '@/components/ShareButtons';
import { investors, findInvestor, stageLabels, aumLabel } from '@/lib/data';
import { pageMetadata, SITE_URL, absoluteUrl, GITHUB_URL } from '@/lib/site';

// Static export: pre-render one page per investor.
export function generateStaticParams() {
  return investors.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const inv = findInvestor(slug);
  if (!inv) return { title: 'Investor not found', robots: { index: false, follow: false } };
  const title = `${inv.name} — ${inv.kind} in ${inv.country}`;
  const fallback = `${inv.name} is a ${inv.kind}${inv.cityRaw ? ` based in ${inv.cityRaw},` : ' in'} ${inv.country}. See sectors, stages, check size and contact details — free on SupaCraft.`;
  const description = inv.bio ? inv.bio.slice(0, 155) : fallback;
  return {
    ...pageMetadata({
      title,
      description,
      path: `/investors/${inv.slug}`,
      image: '/og-image.png',
      imageAlt: `${inv.name} — ${inv.kind} in ${inv.country} on SupaCraft`,
      type: 'profile',
      keywords: [
        inv.name,
        inv.kind,
        inv.country,
        ...(inv.cityRaw ? [inv.cityRaw] : []),
        ...inv.themes.slice(0, 6),
        'investor profile',
        'startup investors',
      ],
    }),
    robots: { index: true, follow: true },
  };
}

export default async function InvestorPage({ params }) {
  const { slug } = await params;
  const inv = findInvestor(slug);
  if (!inv) notFound();

  const related = investors.filter((i) => i.country === inv.country && i.id !== inv.id).slice(0, 3);
  const socials = Object.entries(inv.socials || {}).filter(([, url]) => url);
  const socialIcons = {
    linkedin: 'linkedin',
    x: 'xSocial',
    instagram: 'instagram',
    facebook: 'facebook',
    tiktok: 'facebook',
  };
  const profileUrl = `${SITE_URL}/investors/${inv.slug}`;
  const isPerson = inv.kind === 'Individual' || inv.kind === 'Angel Investor';
  const profileJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: profileUrl,
    name: `${inv.name} — ${inv.kind} in ${inv.country}`,
    description: inv.bio || `${inv.kind} in ${inv.country}`,
    mainEntity: {
      '@type': isPerson ? 'Person' : 'Organization',
      name: inv.name,
      description: inv.bio || undefined,
      url: inv.website || undefined,
      image: inv.photo || inv.logo ? absoluteUrl(inv.photo || inv.logo) : undefined,
      sameAs: socials.map(([, url]) => url),
      address: {
        '@type': 'PostalAddress',
        addressLocality: inv.cityRaw || undefined,
        addressCountry: inv.country,
      },
    },
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Find investors', item: `${SITE_URL}/find` },
      { '@type': 'ListItem', position: 3, name: inv.name, item: profileUrl },
    ],
  };

  return (
    <>
      <JsonLd data={profileJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <Blobs variant="top" />
        <div
          className="container"
          style={{ position: 'relative', zIndex: 1, paddingTop: 'clamp(32px, 5vw, 56px)', paddingBottom: 'var(--sp-9)' }}
        >
          <Link href="/find" className="link-arrow" style={{ marginBottom: 'var(--sp-6)' }}>
            <Icon name="arrowLeft" size={15} />
            All investors
          </Link>

          <div className="row" style={{ gap: 'var(--sp-7)', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <Avatar src={inv.photo} fallbackSrc={inv.logo} name={inv.name} id={inv.id} size={96} />
            <div style={{ minWidth: 260, flex: 1 }}>
              <h1 style={{ fontSize: 'clamp(1.9rem, 4.4vw, 2.7rem)' }}>{inv.name}</h1>
              <div className="inv-meta" style={{ marginTop: 'var(--sp-4)', fontSize: 'var(--fs-micro)' }}>
                <span className="tag">{inv.kind}</span>
                <span className="cchip" title={inv.country}>
                  {inv.countryCode}
                </span>
                {inv.takesPitches ? (
                  <span className="tag tag-ok">Takes pitches</span>
                ) : (
                  <span className="tag">Not taking pitches</span>
                )}
                {aumLabel(inv) && <span className="tag">{aumLabel(inv)}</span>}
              </div>
              <div className="inv-meta" style={{ marginTop: 'var(--sp-3)' }}>
                <Icon name="mapPin" size={14} />
                {inv.cityRaw ? `${inv.cityRaw}, ` : ''}
                {inv.country}
                {inv.role ? <span>· {inv.role}</span> : null}
              </div>
              {inv.worksAt && (
                <p className="sub" style={{ marginTop: 'var(--sp-3)' }}>
                  Works at <strong>{inv.worksAt}</strong>
                </p>
              )}
              <div className="row" style={{ marginTop: 'var(--sp-5)', gap: 'var(--sp-4)' }}>
                <span className="eyebrow">Share this profile</span>
                <ShareButtons
                  url={profileUrl}
                  title={`${inv.name} — ${inv.kind} in ${inv.country} | SupaCraft`}
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 'var(--sp-13)' }}>
        <div className="detail-grid">
          <div className="stack">
            {inv.bio && (
              <div className="card">
                <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-5)' }}>About</h3>
                <p className="sub-2" style={{ fontSize: 'var(--fs-xs)', lineHeight: 1.65 }}>
                  {inv.bio}
                </p>
              </div>
            )}

            <div className="card">
              <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-5)' }}>What they invest in</h3>
              {inv.themes.length > 0 ? (
                <div className="inv-tags" style={{ marginTop: 0 }}>
                  {inv.themes.map((t) => (
                    <Link href={`/find?sector=${encodeURIComponent(t)}`} className="tag" key={t} style={{ cursor: 'pointer' }}>
                      {t}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="sub">No sectors listed — this one is sector-agnostic or open to anything.</p>
              )}
              {inv.stages.length > 0 && (
                <>
                  <p className="eyebrow" style={{ marginTop: 'var(--sp-6)', marginBottom: 'var(--sp-3)' }}>
                    Stages
                  </p>
                  <div className="inv-tags" style={{ marginTop: 0 }}>
                    {inv.stages.map((st) => (
                      <Link href={`/find?stage=${encodeURIComponent(stageLabels[st] || st)}`} className="tag" key={st}>
                        {stageLabels[st] || st}
                      </Link>
                    ))}
                  </div>
                </>
              )}
              {inv.checkSize && (
                <p className="sub" style={{ marginTop: 'var(--sp-6)' }}>
                  Typical check size: <strong>{inv.checkSize}</strong>
                </p>
              )}
              {inv.geoFocus && (
                <p className="sub" style={{ marginTop: 'var(--sp-6)' }}>
                  Where they invest: <strong>{inv.geoFocus}</strong>
                </p>
              )}
            </div>

            {inv.keyPerson && (inv.keyPerson.name || inv.keyPerson.role) && (
              <div className="card">
                <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-5)' }}>Key person</h3>
                <div className="row" style={{ gap: 'var(--sp-3)' }}>
                  <strong style={{ fontSize: 'var(--fs-xs)' }}>{inv.keyPerson.name}</strong>
                  {inv.keyPerson.role && <span className="sub" style={{ fontSize: 'var(--fs-micro)' }}>{inv.keyPerson.role}</span>}
                </div>
                <div className="row" style={{ marginTop: 'var(--sp-4)', gap: 'var(--sp-3)' }}>
                  {inv.keyPerson.linkedin && (
                    <a className="tag" href={inv.keyPerson.linkedin} target="_blank" rel="noopener noreferrer">
                      <Icon name="linkedin" size={13} /> LinkedIn
                    </a>
                  )}
                  {inv.keyPerson.x && (
                    <a className="tag" href={inv.keyPerson.x} target="_blank" rel="noopener noreferrer">
                      <Icon name="xSocial" size={13} /> X
                    </a>
                  )}
                  {inv.keyPerson.email && (
                    <a className="tag" href={`mailto:${inv.keyPerson.email}`}>
                      <Icon name="mail" size={13} /> Email
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ---------- side column ---------- */}
          <div className="stack">
            <div className="card">
              <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-5)' }}>Contact</h3>
              <div className="stack" style={{ gap: 'var(--sp-4)' }}>
                {inv.emails.map((e) => (
                  <a key={e} className="btn btn-ghost" href={`mailto:${e}`} style={{ justifyContent: 'flex-start' }}>
                    <Icon name="mail" size={15} />
                    {e}
                  </a>
                ))}
                {inv.phone && (
                  <a className="btn btn-ghost" href={`tel:${inv.phone.replace(/[^+\d]/g, '')}`} style={{ justifyContent: 'flex-start' }}>
                    <Icon name="phone" size={15} />
                    {inv.phone}
                  </a>
                )}
                {inv.website && (
                  <a className="btn btn-ghost" href={inv.website} target="_blank" rel="noopener noreferrer" style={{ justifyContent: 'flex-start' }}>
                    <Icon name="globe" size={15} />
                    {inv.website.replace(/^https?:\/\/(www\.)?/, '')}
                    <Icon name="external" size={12} />
                  </a>
                )}
                {inv.contactUrl && (
                  <a className="btn btn-ghost" href={inv.contactUrl} target="_blank" rel="noopener noreferrer" style={{ justifyContent: 'flex-start' }}>
                    <Icon name="external" size={15} />
                    Contact page
                    <Icon name="external" size={12} />
                  </a>
                )}
                {inv.applicationUrl && (
                  <a className="btn btn-ghost" href={inv.applicationUrl} target="_blank" rel="noopener noreferrer" style={{ justifyContent: 'flex-start' }}>
                    <Icon name="arrowRight" size={15} />
                    Apply / pitch here
                  </a>
                )}
                {!inv.emails.length && !inv.phone && !inv.website && (
                  <p className="sub" style={{ fontSize: 'var(--fs-micro)' }}>
                    No public contact details — try the source link below.
                  </p>
                )}
              </div>
              {socials.length > 0 && (
                <>
                  <p className="eyebrow" style={{ margin: 'var(--sp-6) 0 var(--sp-3)' }}>
                    Socials
                  </p>
                  <div className="row" style={{ gap: 'var(--sp-3)' }}>
                    {socials.map(([key, url]) => (
                      <a
                        key={key}
                        className="icon-btn"
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${inv.name} on ${key}`}
                        title={key}
                      >
                        <Icon name={socialIcons[key] || 'globe'} size={15} />
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="card">
              <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-5)' }}>Money</h3>
              <dl className="kv">
                <dt>AUM</dt>
                <dd>{inv.aumRaw || 'Not specified'}</dd>
                <dt>Type</dt>
                <dd>{inv.aumType || '—'}</dd>
                <dt>Check size</dt>
                <dd>{inv.checkSize || '—'}</dd>
                <dt>Takes pitches</dt>
                <dd>{inv.takesPitches ? 'Yes' : 'No'}</dd>
              </dl>
            </div>

            <div className="card">
              <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 'var(--sp-5)' }}>Source</h3>
              <div className="stack" style={{ gap: 'var(--sp-4)' }}>
                {inv.sourceUrl && (
                  <a className="link-arrow" href={inv.sourceUrl} target="_blank" rel="noopener noreferrer">
                    Original profile
                    <Icon name="external" size={14} />
                  </a>
                )}
                {inv.notes && <p className="sub" style={{ fontSize: 'var(--fs-micro)' }}>{inv.notes}</p>}
                <a className="link-arrow" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  <Icon name="star" size={14} />
                  Star SupaCraft on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <>
            <h2 style={{ fontSize: 'var(--fs-xl)', margin: 'var(--sp-12) 0 var(--sp-6)' }}>
              More in {inv.country}
            </h2>
            <div className="grid-cards">
              {related.map((r) => (
                <InvestorCard key={r.id} inv={r} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
