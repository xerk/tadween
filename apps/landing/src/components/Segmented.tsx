'use client';

import { useState, type ReactNode } from 'react';

/** The design system's segmented control: a thumb behind the chosen option that stretches like
    rubber on its way, as the app's (SegmentedControl): its leading edge springs ahead and its
    trailing edge follows (landing.css, "Segmented control"). */
export function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: ReactNode }[]; onChange: (v: T) => void }) {
  const i = Math.max(0, options.findIndex((o) => o.value === value));
  // Which way the thumb last moved, so the edge facing the move leads
  const [moved, setMoved] = useState<{ i: number; dir?: 'next' | 'prev' }>({ i });
  if (moved.i !== i) {
    setMoved({ i, dir: i > moved.i ? 'next' : 'prev' });
  }
  return (
    <div className="pz-seg" role="group" aria-label={label} data-dir={moved.dir} style={{ ['--n' as string]: options.length, ['--i' as string]: i }}>
      <span className="pz-seg-thumb" aria-hidden="true" />
      {options.map((o) => (
        <button key={o.value} type="button" className="pz-seg-item" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
