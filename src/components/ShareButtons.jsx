'use client';

import { useState } from 'react';
import Icon from './Icon';

export default function ShareButtons({ url, title, compact = false, useLocation = false }) {
  const [copied, setCopied] = useState(false);
  const encodedText = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  const copy = async () => {
    try {
      const link = useLocation && typeof window !== 'undefined' ? window.location.href : url;
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const links = [
    { key: 'x', label: 'Share on X', icon: 'xSocial', href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}` },
    { key: 'linkedin', label: 'Share on LinkedIn', icon: 'linkedin', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { key: 'whatsapp', label: 'Share on WhatsApp', icon: 'globe', href: `https://wa.me/?text=${encodedText}%20${encodedUrl}` },
  ];

  const refreshLiveUrl = (e, key) => {
    if (!useLocation) return;
    const live = encodeURIComponent(window.location.href);
    const target =
      key === 'x'
        ? `https://twitter.com/intent/tweet?text=${encodedText}&url=${live}`
        : key === 'linkedin'
          ? `https://www.linkedin.com/sharing/share-offsite/?url=${live}`
          : `https://wa.me/?text=${encodedText}%20${live}`;
    e.currentTarget.href = target;
  };

  return (
    <div className={`share-row${compact ? ' compact' : ''}`}>
      {links.map((l) => (
        <a
          key={l.key}
          className="share-btn"
          href={l.href}
          onClick={(e) => refreshLiveUrl(e, l.key)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={l.label}
          title={l.label}
        >
          <Icon name={l.icon} size={15} />
        </a>
      ))}
      <button type="button" className="share-btn" onClick={copy} aria-label="Copy link" title="Copy link">
        <Icon name={copied ? 'check' : 'link'} size={15} />
      </button>
      {copied && <span className="share-copied" role="status">Link copied</span>}
    </div>
  );
}
