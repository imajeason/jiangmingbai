'use client';

import React, { useState } from 'react';

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

const PRESETS = [10, 12.5, 20, 25, 40, 50, 62.5, 75, 80, 100];

export default function PercentConvertLab() {
  const [pct, setPct] = useState<number>(25);

  const dec = (pct / 100).toFixed(3).replace(/\.?0+$/, '');
  const scaled = Math.round(pct * 10);
  const g = gcd(scaled, 1000);
  const simpNum = scaled / g;
  const simpDen = 1000 / g;
  const filledCells = Math.round(pct);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        {PRESETS.map((p) => (
          <button
            key={p}
            onClick={() => setPct(p)}
            style={{
              padding: '5px 10px',
              borderRadius: 999,
              border: pct === p ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: pct === p ? '#2563eb' : '#f8fafc',
              color: pct === p ? '#fff' : '#0f172a',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {p}%
          </button>
        ))}
      </div>

      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 14 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>拖动滑块看三种写法同步变化：{pct}%</div>
        <input type="range" min={1} max={100} step={0.5} value={pct} onChange={(e) => setPct(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, alignItems: 'center' }}>
        {/* 10x10 Hundred Grid */}
        <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', textAlign: 'center' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 2, maxWidth: 210, margin: '0 auto' }}>
            {Array.from({ length: 100 }).map((_, i) => (
              <div
                key={i}
                style={{
                  aspectRatio: '1',
                  borderRadius: 2,
                  background: i < filledCells ? '#3b82f6' : '#e2e8f0',
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: 12, color: '#475569', marginTop: 8 }}>百格图：涂满 {filledCells} / 100 格</div>
        </div>

        {/* Three linked cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ background: '#eff6ff', border: '1.5px solid #93c5fd', borderRadius: 10, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#1e3a8a' }}>百分数</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#1d4ed8' }}>{pct}%</span>
          </div>
          <div style={{ background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: 10, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#166534' }}>小数（去 %，左移 2 位）</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#047857' }}>{dec}</span>
          </div>
          <div style={{ background: '#fffbeb', border: '1.5px solid #fcd34d', borderRadius: 10, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#92400e' }}>最简分数</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#b45309' }}>
              {simpDen === 1 ? simpNum : `${simpNum}/${simpDen}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
