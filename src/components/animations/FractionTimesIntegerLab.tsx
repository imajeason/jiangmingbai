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

export default function FractionTimesIntegerLab() {
  const [num, setNum] = useState<number>(2);
  const [den, setDen] = useState<number>(9);
  const [copies, setCopies] = useState<number>(3);

  const rawNum = num * copies;
  const g = gcd(rawNum, den);
  const simpNum = rawNum / g;
  const simpDen = den / g;
  const crossG = gcd(copies, den);
  const totalCircles = Math.ceil(rawNum / den);

  const renderCake = (cakeIdx: number) => {
    const startSlice = cakeIdx * den;
    const filledHere = Math.max(0, Math.min(den, rawNum - startSlice));
    const cx = 60;
    const cy = 60;
    const r = 46;

    const slices = Array.from({ length: den }, (_, i) => {
      const a0 = (i / den) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((i + 1) / den) * Math.PI * 2 - Math.PI / 2;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const d = `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`;
      const isFilled = i < filledHere;
      const copyIdx = Math.floor((startSlice + i) / num);
      const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];
      const fill = isFilled ? colors[copyIdx % colors.length] : '#f1f5f9';
      return <path key={i} d={d} fill={fill} stroke="#ffffff" strokeWidth={1.6} />;
    });

    return (
      <svg key={cakeIdx} viewBox="0 0 120 120" style={{ width: 108, height: 108 }}>
        {slices}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#334155" strokeWidth={1.5} />
      </svg>
    );
  };

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>每份分子：{num}</div>
          <input type="range" min={1} max={Math.min(5, den - 1)} value={Math.min(num, den - 1)} onChange={(e) => setNum(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>分母（平均分成几份）：{den}</div>
          <input
            type="range"
            min={3}
            max={12}
            value={den}
            onChange={(e) => {
              const nextD = Number(e.target.value);
              setDen(nextD);
              if (num >= nextD) setNum(nextD - 1);
            }}
            style={{ width: '100%' }}
          />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>份数（乘以整数）：{copies} 份</div>
          <input type="range" min={1} max={6} value={copies} onChange={(e) => setCopies(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'center' }}>
        {Array.from({ length: Math.min(totalCircles, 4) }).map((_, i) => renderCake(i))}
        {totalCircles > 4 && <span style={{ fontSize: 13, color: '#64748b' }}>…共需 {totalCircles} 个圆</span>}
      </div>

      <div style={{ marginTop: 14, background: '#eff6ff', borderRadius: 12, padding: '12px 14px', fontSize: 14, color: '#1e3a8a', lineHeight: 1.7 }}>
        <div>
          <strong>意义（每份数 × 份数）：</strong>
          每份是 <strong>{num}/{den}</strong> 个，共 <strong>{copies}</strong> 份，算式写作：<strong>{num}/{den} × {copies}</strong>
        </div>
        <div>
          <strong>计算过程：</strong>
          ({num} × {copies}) / {den} = <strong>{rawNum}/{den}</strong>
          {g > 1 && (
            <span>
              {' '}→ 约分为 <strong>{simpDen === 1 ? simpNum : `${simpNum}/${simpDen}`}</strong>
            </span>
          )}
        </div>
        {crossG > 1 && (
          <div style={{ fontSize: 12.5, color: '#047857', marginTop: 4 }}>
            <strong>先约分小窍门：</strong>整数 {copies} 和分母 {den} 可以先同时除以 {crossG}，变成 {num}/{den / crossG} × {copies / crossG}，算起来更简单！
          </div>
        )}
      </div>
    </div>
  );
}
