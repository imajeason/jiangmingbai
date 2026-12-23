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

export default function RatioMeaningLab() {
  const [a, setA] = useState<number>(6);
  const [b, setB] = useState<number>(4);

  const g = gcd(a, b);
  const simpA = a / g;
  const simpB = b / g;
  const value = (a / b).toFixed(2).replace(/\.00$/, '');

  const maxBar = Math.max(a, b, 1);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>前项（果汁杯数）：{a}</div>
          <input type="range" min={1} max={12} value={a} onChange={(e) => setA(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#92400e', marginBottom: 4 }}>后项（水杯数，不能为 0）：{b}</div>
          <input type="range" min={1} max={12} value={b} onChange={(e) => setB(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      {/* Visual comparison bars */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <span style={{ width: 66, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>前项 {a}</span>
          <div style={{ flex: 1, background: '#e2e8f0', borderRadius: 8, height: 26, overflow: 'hidden' }}>
            <div style={{ width: `${(a / maxBar) * 100}%`, height: '100%', background: '#3b82f6', transition: 'width 0.2s' }} />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 66, fontSize: 13, fontWeight: 700, color: '#b45309' }}>后项 {b}</span>
          <div style={{ flex: 1, background: '#e2e8f0', borderRadius: 8, height: 26, overflow: 'hidden' }}>
            <div style={{ width: `${(b / maxBar) * 100}%`, height: '100%', background: '#f59e0b', transition: 'width 0.2s' }} />
          </div>
        </div>
      </div>

      {/* Equivalence bridge */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
        <div style={{ background: '#eff6ff', borderRadius: 10, padding: 12, textAlign: 'center', border: '1px solid #bfdbfe' }}>
          <div style={{ fontSize: 12, color: '#475569' }}>比的形式</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#1d4ed8' }}>{a} : {b}</div>
        </div>
        <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 12, textAlign: 'center', border: '1px solid #bbf7d0' }}>
          <div style={{ fontSize: 12, color: '#475569' }}>除法形式</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#047857' }}>{a} ÷ {b}</div>
        </div>
        <div style={{ background: '#fefce8', borderRadius: 10, padding: 12, textAlign: 'center', border: '1px solid #fde047' }}>
          <div style={{ fontSize: 12, color: '#475569' }}>分数 / 比值</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#a16207' }}>
            {simpA}/{simpB} ≈ {value}
          </div>
        </div>
      </div>
    </div>
  );
}
