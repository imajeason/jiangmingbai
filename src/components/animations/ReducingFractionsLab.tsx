'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

const PRESETS = [
  { label: '12/18', n: 12, d: 18 },
  { label: '16/24', n: 16, d: 24 },
  { label: '15/25', n: 15, d: 25 },
  { label: '18/30', n: 18, d: 30 },
];

export default function ReducingFractionsLab() {
  const [pi, setPi] = useState(0);
  const [reduced, setReduced] = useState(true);
  const p = PRESETS[pi];
  const g = gcd(p.n, p.d);
  const rn = p.n / g;
  const rd = p.d / g;

  const barW = 360;
  const x0 = 50;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>约分 · 最大公因数瘦身台</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {PRESETS.map((pr, i) => (
          <button key={pr.label} onClick={() => setPi(i)} style={{
            padding: '6px 14px', borderRadius: 8, border: pi === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: pi === i ? '#dbeafe' : '#fff', color: pi === i ? '#1e40af' : '#334155', fontWeight: 700, fontSize: 13.5, cursor: 'pointer',
          }}>{pr.label}</button>
        ))}
        <button onClick={() => setReduced((r) => !r)} style={{
          marginLeft: 'auto', padding: '6px 14px', borderRadius: 8, border: '2px solid #10b981',
          background: reduced ? '#d1fae5' : '#fff', color: '#065f46', fontWeight: 700, fontSize: 13, cursor: 'pointer',
        }}>{reduced ? '已约分至最简 ✓' : '一键约分！'}</button>
      </div>

      <svg viewBox="0 0 460 198" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#1e3a8a">
          原分数 {p.n}/{p.d}（分成 {p.d} 份，取 {p.n} 份）
        </text>
        {Array.from({ length: p.d }).map((_, i) => (
          <rect key={`o-${i}`} x={x0 + (i / p.d) * barW} y={36} width={barW / p.d - 1} height={36} rx={2} fill={i < p.n ? '#3b82f6' : '#e2e8f0'} />
        ))}

        {reduced && (
          <g>
            <text x={230} y={96} textAnchor="middle" fontSize={13} fontWeight={800} fill="#059669">
              ↓ 分子、分母同时 ÷ 最大公因数 {g}，涂色长度完全不变！
            </text>
            {Array.from({ length: rd }).map((_, i) => (
              <rect key={`r-${i}`} x={x0 + (i / rd) * barW} y={110} width={barW / rd - 2} height={36} rx={4} fill={i < rn ? '#10b981' : '#e2e8f0'} />
            ))}
            <text x={230} y={172} textAnchor="middle" fontSize={15} fontWeight={800} fill="#065f46">
              最简分数：{p.n}/{p.d} = ({p.n}÷{g})/({p.d}÷{g}) = {rn}/{rd}
            </text>
          </g>
        )}
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af', display: 'flex', gap: 8, alignItems: 'center' }}>
        <CheckCircle2 size={16} color="#2563eb" style={{ flexShrink: 0 }} />
        <span>约分的秘诀：必须约到<b>分子和分母只有公因数 1</b>（最简分数）为止！</span>
      </div>
    </div>
  );
}
