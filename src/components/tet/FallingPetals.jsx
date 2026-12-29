import React, { useMemo } from 'react';

export default function FallingPetals({ enabled, reducedMotion }) {
  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${(i * 6.3 + 2) % 96}%`,
        dur: `${10 + (i % 6) * 2.2}s`,
        delay: `${-(i * 1.3)}s`,
        sway: `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 12)}px`,
        size: 13 + (i % 4) * 3,
        isDao: i % 4 === 0, // Mix of golden Mai & soft pink Đào
      })),
    []
  );

  if (!enabled || reducedMotion) return null;

  return (
    <div
      className="no-print fixed inset-0 pointer-events-none overflow-hidden z-30"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <div
          key={p.id}
          className="animate-petal absolute top-0"
          style={{
            left: p.left,
            '--dur': p.dur,
            '--delay': p.delay,
            '--sway-x': p.sway,
          }}
        >
          <svg
            width={p.size}
            height={p.size}
            viewBox="0 0 24 24"
            fill="none"
            className="opacity-85 drop-shadow-xs"
          >
            {p.isDao ? (
              <g>
                <circle cx="12" cy="6" r="4.2" fill="#FDA4AF" />
                <circle cx="17.7" cy="10.2" r="4.2" fill="#FB7185" />
                <circle cx="15.5" cy="16.8" r="4.2" fill="#FDA4AF" />
                <circle cx="8.5" cy="16.8" r="4.2" fill="#FB7185" />
                <circle cx="6.3" cy="10.2" r="4.2" fill="#FDA4AF" />
                <circle cx="12" cy="12" r="2.3" fill="#FDE047" />
              </g>
            ) : (
              <g>
                <circle cx="12" cy="6" r="4.3" fill="#FACC15" />
                <circle cx="17.7" cy="10.2" r="4.3" fill="#FBBF24" />
                <circle cx="15.5" cy="16.8" r="4.3" fill="#FDE047" />
                <circle cx="8.5" cy="16.8" r="4.3" fill="#FBBF24" />
                <circle cx="6.3" cy="10.2" r="4.3" fill="#FACC15" />
                <circle cx="12" cy="12" r="2.2" fill="#D97706" />
              </g>
            )}
          </svg>
        </div>
      ))}
    </div>
  );
}
