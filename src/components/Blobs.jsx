// Decorative gradient halo blobs (per the reference screenshots' soft light halos).

export default function Blobs({ variant = 'full' }) {
  const blobs =
    variant === 'top'
      ? ['b1', 'b2', 'b3', 'b4']
      : ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'];
  return (
    <div className="blob-field" aria-hidden="true">
      {blobs.map((b) => (
        <span key={b} className={`blob ${b}`} />
      ))}
    </div>
  );
}
