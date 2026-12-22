'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}
function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}

const PRESETS = [
  { label: '2/5 vs 3/7', n1: 2, d1: 5, n2: 3, d2: 7 },
  { label: '3/4 vs 5/6', n1: 3, d1: 4, n2: 5, d2: 6 },
  { label: '5/8 vs 7/12', n1: 5, d1: 8, n2: 7, d2: 12 },
];

export default function CommonDenomLab() {
  const [pi, setPi] = useState(0);
  const [unified, setUnified] = useState(true);
  const p = PRESETS[pi];

  const cd = lcm(p.d1, p.d2);
  const k1 = cd / p.d1;
  const k2 = cd / p.d2;
  const cn1 = p.n1 * k1;
  const cn2 = p.n2 * k2;
  const cmp = cn1 === cn2 ? '=' : cn1 > cn2 ? '>' : '<';

  const barW = 340;
  const x0 = 96;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>通分 · 统一尺子比大小</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {PRESETS.map((pr, i) => (
          <button key={pr.label} onClick={() => setPi(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: pi === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: pi === i ? '#dbeafe' : '#fff', color: pi === i ? '#1e40af' : '#334155', fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>{pr.label}</button>
        ))}
        <button onClick={() => setUnified((u) => !u)} style={{
          marginLeft: 'auto', padding: '6px 12px', borderRadius: 8, border: '2px solid #f59e0b',
          background: unified ? '#fef3c7' : '#fff', color: '#92400e', fontWeight: 700, fontSize: 13, cursor: 'pointer',
        }}>{unified ? `已通分（公分母 ${cd}）` : '一键通分！'}</button>
      </div>

      <svg viewBox="0 0 460 198" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#1e3a8a">
          最小公倍数 lcm({p.d1}, {p.d2}) = {cd}
        </text>

        {/* Bar 1 */}
        <text x={84} y={70} textAnchor="end" fontSize={14} fontWeight={800} fill="#2563eb">
          {unified ? `${cn1}/${cd}` : `${p.n1}/${p.d1}`}
        </text>
        {Array.from({ length: unified ? cd : p.d1 }).map((_, i) => (
          <rect key={`a-${i}`} x={x0 + (i / (unified ? cd : p.d1)) * barW} y={48} width={Math.max(2, barW / (unified ? cd : p.d1) - 1)} height={34} rx={2} fill={i < (unified ? cn1 : p.n1) ? '#3b82f6' : '#e2e8f0'} />
        ))}

        {/* Bar 2 */}
        <text x={84} y={120} textAnchor="end" fontSize={14} fontWeight={800} fill="#ea580c">
          {unified ? `${cn2}/${cd}` : `${p.n2}/${p.d2}`}
        </text>
        {Array.from({ length: unified ? cd : p.d2 }).map((_, i) => (
          <rect key={`b-${i}`} x={x0 + (i / (unified ? cd : p.d2)) * barW} y={98} width={Math.max(2, barW / (unified ? cd : p.d2) - 1)} height={34} rx={2} fill={i < (unified ? cn2 : p.n2) ? '#f97316' : '#e2e8f0'} />
        ))}

        <rect x={36} y={148} width={388} height={36} rx={8} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.6} />
        <text x={230} y={171} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#065f46">
          {unified
            ? `${p.n1}/${p.d1}=${cn1}/${cd}，${p.n2}/${p.d2}=${cn2}/${cd} → 所以 ${p.n1}/${p.d1} ${cmp} ${p.n2}/${p.d2}！`
            : '分母不同不好比，点击「一键通分」换成相同的格子大小！'}
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#fefce8', borderRadius: 10, border: '1px solid #fde047', fontSize: 13, color: '#854d0e' }}>
        💡 <b>易错提醒：</b>分母扩大几倍（×{k1} 或 ×{k2}），<b>分子也必须同时乘相同的数</b>，这样分数大小才不会变！
      </div>
    </div>
  );
}
