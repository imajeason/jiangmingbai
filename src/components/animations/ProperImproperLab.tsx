'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function ProperImproperLab() {
  const [num, setNum] = useState(7);
  const [den, setDen] = useState(4);

  const isProper = num < den;
  const q = Math.floor(num / den);
  const r = num % den;
  const label = isProper ? '真分数（< 1）' : r === 0 ? `假分数（= ${q}，整数）` : `假分数（= ${q} 又 ${r}/${den}）`;
  const color = isProper ? '#2563eb' : r === 0 ? '#16a34a' : '#f97316';

  const maxCircles = Math.max(2, Math.ceil(num / den));
  const spacing = Math.min(110, Math.floor(380 / maxCircles));
  const startX = 230 - ((maxCircles - 1) * spacing) / 2;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>真分数和假分数 · 披萨互化台</span>
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
        <label style={{ flex: 1, minWidth: 150, fontSize: 13.5, fontWeight: 700, color: '#334155' }}>
          分子：{num}
          <input type="range" min={1} max={12} value={num} onChange={(e) => setNum(+e.target.value)} style={{ width: '100%' }} />
        </label>
        <label style={{ flex: 1, minWidth: 150, fontSize: 13.5, fontWeight: 700, color: '#334155' }}>
          分母：{den}
          <input type="range" min={2} max={6} value={den} onChange={(e) => setDen(+e.target.value)} style={{ width: '100%' }} />
        </label>
      </div>

      <svg viewBox="0 0 460 198" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill={color}>
          {num}/{den} → {label}
        </text>

        {Array.from({ length: maxCircles }).map((_, ci) => {
          const cx = startX + ci * spacing;
          const cy = 96;
          const radius = 34;
          const filledInThis = Math.max(0, Math.min(den, num - ci * den));
          return (
            <g key={ci}>
              {Array.from({ length: den }).map((_, si) => {
                const a1 = (si / den) * Math.PI * 2 - Math.PI / 2;
                const a2 = ((si + 1) / den) * Math.PI * 2 - Math.PI / 2;
                const x1 = cx + radius * Math.cos(a1);
                const y1 = cy + radius * Math.sin(a1);
                const x2 = cx + radius * Math.cos(a2);
                const y2 = cy + radius * Math.sin(a2);
                const large = 1 / den > 0.5 ? 1 : 0;
                const isFill = si < filledInThis;
                return (
                  <path
                    key={si}
                    d={`M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2} Z`}
                    fill={isFill ? color : '#e2e8f0'}
                    stroke="#fff" strokeWidth={1.5}
                  />
                );
              })}
              <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#475569" strokeWidth={1.5} />
              <text x={cx} y={cy + radius + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill="#475569">第 {ci + 1} 个</text>
            </g>
          );
        })}

        <rect x={44} y={154} width={372} height={30} rx={8} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.4} />
        <text x={230} y={174} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1e3a8a">
          {isProper
            ? `因为分子 ${num} < 分母 ${den}，所以 ${num}/${den} 是真分数（小于 1）`
            : `互化：${num} ÷ ${den} = ${q}${r > 0 ? ` …… ${r} → 写成带分数 ${q} 又 ${r}/${den}` : `（整除，直接写成整数 ${q}）`}`}
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#fefce8', borderRadius: 10, border: '1px solid #fde047', fontSize: 13, color: '#854d0e' }}>
        💡 <b>易错提醒：</b>分子等于分母时（例如 4/4 = 1），它也属于<b>假分数</b>！假分数一定 ≥ 1。
      </div>
    </div>
  );
}
