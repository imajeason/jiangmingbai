'use client';

import React, { useState } from 'react';

const LAYER_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#ef4444'];

export default function NumbersShapesG6Lab() {
  const [mode, setMode] = useState<'odd' | 'half'>('odd');
  const [n, setN] = useState<number>(4);

  const odds = Array.from({ length: n }, (_, i) => 2 * i + 1);
  const cell = Math.floor(168 / Math.max(n, 4));

  // Geometric series 1/2 + 1/4 + ...
  const halfTerms = Array.from({ length: n }, (_, i) => ({
    den: Math.pow(2, i + 1),
    color: LAYER_COLORS[i % LAYER_COLORS.length],
  }));
  const halfSumNum = Math.pow(2, n) - 1;
  const halfSumDen = Math.pow(2, n);

  const renderHalfRects = () => {
    let x = 20;
    let y = 20;
    let w = 220;
    let h = 160;
    const rects: React.ReactNode[] = [];
    for (let i = 0; i < n; i++) {
      const den = Math.pow(2, i + 1);
      const color = LAYER_COLORS[i % LAYER_COLORS.length];
      if (i % 2 === 0) {
        const rw = w / 2;
        rects.push(
          <g key={i}>
            <rect x={x} y={y} width={rw} height={h} fill={color} fillOpacity={0.8} stroke="#fff" strokeWidth={1.5} />
            {rw >= 26 && (
              <text x={x + rw / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={800} fill="#fff">
                1/{den}
              </text>
            )}
          </g>
        );
        x += rw;
        w -= rw;
      } else {
        const rh = h / 2;
        rects.push(
          <g key={i}>
            <rect x={x} y={y} width={w} height={rh} fill={color} fillOpacity={0.8} stroke="#fff" strokeWidth={1.5} />
            {rh >= 22 && w >= 26 && (
              <text x={x + w / 2} y={y + rh / 2 + 4} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#fff">
                1/{den}
              </text>
            )}
          </g>
        );
        y += rh;
        h -= rh;
      }
    }
    rects.push(
      <rect key="rem" x={x} y={y} width={w} height={h} fill="#f1f5f9" stroke="#64748b" strokeWidth={1.5} strokeDasharray="4 3" />
    );
    return rects;
  };

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            onClick={() => setMode('odd')}
            style={{ padding: '6px 14px', borderRadius: 999, border: mode === 'odd' ? '1.5px solid #2563eb' : '1px solid #cbd5e1', background: mode === 'odd' ? '#2563eb' : '#f8fafc', color: mode === 'odd' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
          >
            连续奇数和 = n²
          </button>
          <button
            onClick={() => setMode('half')}
            style={{ padding: '6px 14px', borderRadius: 999, border: mode === 'half' ? '1.5px solid #059669' : '1px solid #cbd5e1', background: mode === 'half' ? '#059669' : '#f8fafc', color: mode === 'half' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
          >
            1/2 + 1/4 + 1/8 + … → 1
          </button>
        </div>

        <label style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
          项数 n = {n}
          <input type="range" min={1} max={7} value={n} onChange={(e) => setN(Number(e.target.value))} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', textAlign: 'center' }}>
        {mode === 'odd' ? (
          <svg viewBox="0 0 220 205" style={{ width: '100%', maxWidth: 260, height: 'auto', display: 'block', margin: '0 auto' }}>
            {Array.from({ length: n }).map((_, r) =>
              Array.from({ length: n }).map((__, c) => {
                const layer = Math.max(r, c);
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={26 + c * cell}
                    y={14 + r * cell}
                    width={cell - 2}
                    height={cell - 2}
                    rx={4}
                    fill={LAYER_COLORS[layer % LAYER_COLORS.length]}
                  />
                );
              })
            )}
            <text x={110} y={196} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e3a8a">
              边长 {n} × {n} = {n * n} 格（每层 L 形加一个奇数）
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 260 205" style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}>
            {renderHalfRects()}
            <rect x={20} y={20} width={220} height={160} fill="none" stroke="#0f172a" strokeWidth={2} />
            <text x={130} y={197} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">
              空白只剩 1/{halfSumDen}，已涂满 {halfSumNum}/{halfSumDen}（无限逼近 1！）
            </text>
          </svg>
        )}
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        {mode === 'odd' ? (
          <><strong>算式：</strong>{odds.join(' + ')} = <strong>{n}² = {n * n}</strong></>
        ) : (
          <><strong>算式：</strong>{halfTerms.map((t) => `1/${t.den}`).join(' + ')} = 1 - 1/{halfSumDen} = <strong>{halfSumNum}/{halfSumDen}</strong></>
        )}
      </div>
    </div>
  );
}
