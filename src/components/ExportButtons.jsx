'use client';

import Icon from './Icon';
import { exportAsCSV, exportAsJSON } from '@/lib/export';

export default function ExportButtons({ list, label = 'this view' }) {
  const n = list.length;
  return (
    <div className="row" role="group" aria-label={`Export ${label}`}>
      <button className="btn btn-ghost btn-sm" onClick={() => exportAsCSV(list)} disabled={!n}>
        <Icon name="download" size={14} />
        Export CSV
      </button>
      <button className="btn btn-ghost btn-sm" onClick={() => exportAsJSON(list)} disabled={!n}>
        <Icon name="download" size={14} />
        Export JSON
      </button>
    </div>
  );
}
