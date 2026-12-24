'use client';

import React, { useState } from 'react';

export default function CombineLikeTermsG7Lab() {
  const [a1, setA1] = useState<number>(3);
  const [a2, setA2] = useState<number>(-5);
  const [b1, setB1] = useState<number>(2);
  const [b2, setB2] = useState<number>(4);

  const sumX2 = a1 + a2;
  const sumX = b1 + b2;
  const fmtTerm = (c: number, unit: string, first: boolean) => {
    if (c === 0) return '';
    const sign = c > 0 ? (first ? '' : ' + ') : first ? '-' : ' - ';
    const abs = Math.abs(c);
    return `${sign}${abs === 1 ? '' : abs}${unit}`;
  };

  const part1 = fmtTerm(sumX2, 'x²', true);
  const part2 = fmtTerm(sumX, 'x', part1 === '');
  const finalExpr = part1 + part2 || '0';

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 12.5 }}>
          <div style={{ fontWeight: 700, color: '#1d4ed8' }}>x² 项①：{a1}x²</div>
          <input type="range" min={-6} max={6} value={a1} onChange={(e) => setA1(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 12.5 }}>
          <div style={{ fontWeight: 700, color: '#1d4ed8' }}>x² 项②：{a2}x²</div>
          <input type="range" min={-6} max={6} value={a2} onChange={(e) => setA2(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 10, padding: 10, fontSize: 12.5 }}>
          <div style={{ fontWeight: 700, color: '#047857' }}>x 项①：{b1}x</div>
          <input type="range" min={-6} max={6} value={b1} onChange={(e) => setB1(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 10, padding: 10, fontSize: 12.5 }}>
          <div style={{ fontWeight: 700, color: '#047857' }}>x 项②：{b2}x</div>
          <input type="range" min={-6} max={6} value={b2} onChange={(e) => setB2(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0', textAlign: 'center', lineHeight: 1.9 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: '#334155' }}>
          原式：<span style={{ color: '#1d4ed8' }}>{a1}x²</span> + <span style={{ color: '#047857' }}>({b1}x)</span> + <span style={{ color: '#1d4ed8' }}>({a2}x²)</span> + <span style={{ color: '#047857' }}>({b2}x)</span>
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#475569' }}>
          分组：(<span style={{ color: '#1d4ed8' }}>{a1} + ({a2})</span>)x² + (<span style={{ color: '#047857' }}>{b1} + ({b2})</span>)x
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginTop: 4 }}>
          = {finalExpr}
        </div>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>核心口诀：</strong>同类项才能合并（蓝色配蓝色、绿色配绿色），<strong>系数相加，字母和指数照抄不变</strong>！
      </div>
    </div>
  );
}
