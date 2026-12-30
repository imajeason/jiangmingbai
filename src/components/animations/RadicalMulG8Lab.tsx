'use client';

import React, { useState } from 'react';

const PRESETS = [
  { n: 12, k: 2, m: 3 },
  { n: 18, k: 3, m: 2 },
  { n: 24, k: 2, m: 6 },
  { n: 48, k: 4, m: 3 },
  { n: 72, k: 6, m: 2 },
  { n: 75, k: 5, m: 3 },
];

export default function RadicalMulG8Lab() {
  const [idx, setIdx] = useState<number>(1);
  const p = PRESETS[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          二次根式乘法与化简：√(ab) = √a · √b（把最大完全平方因数请出根号外！）
        </text>

        {/* Three-step visual pipeline */}
        <rect x={36} y={50} width={140} height={112} rx={12} fill="#eff6ff" stroke="#93c5fd" />
        <text x={106} y={76} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1d4ed8">① 原二次根式</text>
        <text x={106} y={122} textAnchor="middle" fontSize={26} fontWeight={900} fill="#1e3a8a">√{p.n}</text>

        <text x={190} y={114} textAnchor="middle" fontSize={20} fontWeight={900} fill="#64748b">=</text>

        <rect x={204} y={50} width={226} height={112} rx={12} fill="#fef3c7" stroke="#f59e0b" />
        <text x={317} y={76} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#b45309">② 拆出最大完全平方因数</text>
        <text x={317} y={112} textAnchor="middle" fontSize={19} fontWeight={900} fill="#92400e">
          √({p.k * p.k} × {p.m})
        </text>
        <text x={317} y={144} textAnchor="middle" fontSize={15} fontWeight={800} fill="#b45309">
          = √({p.k}²) · √{p.m}
        </text>

        <text x={444} y={114} textAnchor="middle" fontSize={20} fontWeight={900} fill="#64748b">=</text>

        <rect x={458} y={50} width={166} height={112} rx={12} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
        <text x={541} y={76} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#15803d">③ 最简结果</text>
        <text x={541} y={124} textAnchor="middle" fontSize={26} fontWeight={900} fill="#065f46">{p.k}√{p.m}</text>

        {/* Bottom warning */}
        <rect x={36} y={182} width={588} height={86} rx={10} fill="#fff1f2" stroke="#fda4af" />
        <text x={330} y={208} textAnchor="middle" fontSize={14} fontWeight={900} fill="#be123c">
          ⚠️ 条件红线：√(ab) = √a · √b 必须满足 a ≥ 0 且 b ≥ 0！
        </text>
        <text x={330} y={234} textAnchor="middle" fontSize={13} fontWeight={800} fill="#9f1239">
          经典反例：√((-4)×(-9)) = √36 = 6，绝对不能拆成 √(-4) · √(-9)（实数范围内无意义！）
        </text>
        <text x={330} y={256} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">
          常用完全平方数速查：4(2²)、9(3²)、16(4²)、25(5²)、36(6²)、49(7²)、64(8²)、81(9²)
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {PRESETS.map((item, i) => (
          <button
            key={item.n}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: idx === i ? '#0284c7' : '#cbd5e1',
              background: idx === i ? '#0284c7' : '#ffffff',
              color: idx === i ? '#ffffff' : '#334155',
              fontWeight: 800,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            √{item.n} → {item.k}√{item.m}
          </button>
        ))}
      </div>
    </div>
  );
}
