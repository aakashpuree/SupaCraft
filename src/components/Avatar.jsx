'use client';

import { useState } from 'react';
import { avatarGradient, initials } from '@/lib/data';

export default function Avatar({ src, fallbackSrc, name, id, size = 48 }) {
  const [stage, setStage] = useState(0);
  const srcs = [src, fallbackSrc].filter(Boolean);
  const dims = { width: size, height: size };

  if (stage >= srcs.length) {
    return (
      <span
        className="avatar-fallback"
        style={{ ...dims, background: avatarGradient(id || 0), fontSize: Math.max(11, Math.round(size * 0.34)) }}
        aria-hidden="true"
      >
        {initials(name || '?')}
      </span>
    );
  }

  return (
    <img
      className="avatar"
      style={dims}
      src={srcs[stage]}
      alt=""
      loading="lazy"
      onError={() => setStage((s) => s + 1)}
    />
  );
}
