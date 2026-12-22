'use client';

import React, { useState } from 'react';
import { Sparkles, Eye } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PRESETS = [
  { label: '0.049 × 45', a: 0.049, b: 45, exact: '2.205' },
  { label: '1.79 × 0.56', a: 1.79, b: 0.56, exact: '1.0024' },
  { label: '6.95 × 3.4', a: 6.95, b: 3.4, exact: '23.630' },
];

export default function ProductRoundingLab() {
  const [pi, setPi] = useState(1);
  const [keep, setKeep] = useState<0 | 1 | 2>(2);
  const p = PRESETS[pi];

  const exactNum = Number(p.exact);
  const rounded = exactNum.toFixed(keep);
  const [intPart, decPart = ''] = p.exact.split('.');
  const decideDigit = Number(decPart[keep] ?? '0');
  const roundUp = decideDigit >= 5;
  const hasTrailingZero = keep > 0 && rounded.endsWith('0');

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>积的近似数 · 四舍五入台</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {PRESETS.map((pr, i) => (
          <button key={pr.label} onClick={() => setPi(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: pi === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: pi === i ? '#dbeafe' : '#fff', color: pi === i ? '#1e40af' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{pr.label}</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {[
          { k: 0 as const, label: '保留整数' },
          { k: 1 as const, label: '保留一位小数' },
          { k: 2 as const, label: '保留两位小数' },
        ].map((o) => (
          <button key={o.k} onClick={() => setKeep(o.k)} style={{
            padding: '5px 12px', borderRadius: 8, border: keep === o.k ? '2px solid #059669' : '1px solid #cbd5e1',
            background: keep === o.k ? '#d1fae5' : '#fff', color: keep === o.k ? '#065f46' : '#334155', fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>{o.label}</button>
        ))}
      </div>

      <svg viewBox="0 0 460 190" width="100%" style={{ maxHeight: 210, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#1e3a8a">
          ① 先算精确积：{p.a} × {p.b} = {p.exact}
        </text>

        {/* Digit boxes */}
        <rect x={44} y={60} width={54} height={48} rx={8} fill="#eff6ff" stroke="#2563eb" strokeWidth={2} />
        <text x={71} y={92} textAnchor="middle" fontSize={24} fontWeight={800} fill="#1e3a8a">{intPart}</text>
        <text x={110} y={96} textAnchor="middle" fontSize={28} fontWeight={800} fill="#334155">.</text>

        {decPart.split('').slice(0, 4).map((d, i) => {
          const x = 122 + i * 48;
          const isDecide = i === keep;
          const isKept = i < keep;
          return (
            <g key={i}>
              {isDecide && (
                <>
                  <rect x={x - 3} y={36} width={48} height={18} rx={4} fill="#dc2626" />
                  <text x={x + 21} y={49} textAnchor="middle" fontSize={10} fontWeight={700} fill="#fff">决定位</text>
                </>
              )}
              <rect x={x} y={60} width={42} height={48} rx={8} fill={isDecide ? '#fef2f2' : isKept ? '#eff6ff' : '#f1f5f9'} stroke={isDecide ? '#dc2626' : isKept ? '#2563eb' : '#cbd5e1'} strokeWidth={isDecide ? 2.5 : 1.5} />
              <text x={x + 21} y={92} textAnchor="middle" fontSize={24} fontWeight={800} fill={isDecide ? '#dc2626' : isKept ? '#1e40af' : '#94a3b8'}>{d}</text>
            </g>
          );
        })}

        <text x={338} y={91} textAnchor="middle" fontSize={22} fontWeight={800} fill="#64748b">≈</text>
        <rect x={356} y={60} width={84} height={48} rx={8} fill="#ecfdf5" stroke="#059669" strokeWidth={2.5} />
        <text x={398} y={92} textAnchor="middle" fontSize={22} fontWeight={800} fill="#065f46">{rounded}</text>

        <rect x={44} y={132} width={372} height={40} rx={8} fill={roundUp ? '#fef2f2' : '#f0fdf4'} stroke={roundUp ? '#fca5a5' : '#86efac'} strokeWidth={1.5} />
        <text x={230} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill={roundUp ? '#991b1b' : '#166534'}>
          看第 {keep + 1} 位小数：{decideDigit} {roundUp ? '≥ 5，向前一位进 1！' : '< 5，直接舍去！'} 横式必须写 ≈
        </text>
      </svg>

      {hasTrailingZero && (
        <div style={{ marginTop: 10, padding: '8px 12px', background: '#fef3c7', border: '2px solid #f59e0b', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#92400e' }}>
          <Eye size={16} color="#d97706" />
          <span>⚠️ 近似数 {rounded} 末尾的 0 绝对不能去掉，它表示精确到了{keep === 1 ? '十分位' : '百分位'}！</span>
        </div>
      )}
    </div>
  );
}
