'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from './Icon';

export default function HeroSearch({ placeholder = 'Describe your startup in one line' }) {
  const [value, setValue] = useState('');
  const router = useRouter();

  const submit = (e) => {
    e.preventDefault();
    const q = value.trim();
    router.push(q ? `/find?q=${encodeURIComponent(q)}` : '/find');
  };

  return (
    <form className="search-wrap" onSubmit={submit} role="search" aria-label="Describe your startup">
      <Icon name="search" size={19} className="search-icon" />
      <input
        className="input input-lg"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        maxLength={120}
      />
      <button type="submit" className="round-submit" aria-label="Find matching investors">
        <Icon name="arrowRight" size={19} strokeWidth={2.4} />
      </button>
    </form>
  );
}
