'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function VolumeUnitsLab() {
  const [dim, setDim] = useState<1 | 2 | 3>(3);
  const [val, setVal] = useState(2);

  const info = {
    1: { title: '一维 · 长度单位', rate: 10, units: ['米 (m)', '分米 (dm)', '厘米 (cm)'], desc: '每相邻两个长度单位进率是 10（排成 1 条线）', color: '#2563eb' },
    2: { title: '二维 · 面积单位', rate: 100, units: ['m²', 'dm²', 'cm²'], desc: '每相邻两个面积单位进率是 10×10 = 100（铺成 1 张面）', color: '#10b981' },
    3: { title: '三维 · 体积单位', rate: 1000, units: ['m³', 'dm³', 'cm³'], desc: '每相邻两个体积单位进率是 10×10×10 = 1000（堆成 1 个体）', color: '#f97316' },
  }[dim];

  const v1 = val;
  const v2 = val * info.rate;
  const v3 = val * info.rate * info.rate;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>体积单位 · 1维→2维→3维进率对比</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {([1, 2, 3] as const).map((d) => (
          <button key={d} onClick={() => setDim(d)} style={{
            flex: 1, minWidth: 120, padding: '7px 10px', borderRadius: 8,
            border: dim === d ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: dim === d ? '#dbeafe' : '#fff', color: dim === d ? '#1e40af' : '#334155', fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>{d === 1 ? '长度（进率10）' : d === 2 ? '面积（进率100）' : '体积（进率1000）'}</button>
        ))}
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 13.5, fontWeight: 700, color: '#334155' }}>
          起始数值：<span style={{ color: info.color }}>{val} {info.units[0]}</span>
          <input type="range" min={1} max={5} value={val} onChange={(e) => setVal(+e.target.value)} style={{ width: '100%', marginTop: 4 }} />
        </label>
      </div>

      <svg viewBox="0 0 460 196" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={24} textAnchor="middle" fontSize={14} fontWeight={800} fill={info.color}>{info.title}</text>

        {/* Visual shape icon */}
        {dim === 1 && <line x1={165} y1={52} x2={295} y2={52} stroke="#2563eb" strokeWidth={5} strokeLinecap="round" />}
        {dim === 2 && <rect x={205} y={34} width={50} height={36} rx={3} fill="#a7f3d0" stroke="#10b981" strokeWidth={2} />}
        {dim === 3 && (
          <g>
            <polygon points="208,44 242,44 242,70 208,70" fill="#fed7aa" stroke="#f97316" strokeWidth={1.8} />
            <polygon points="242,44 256,34 256,60 242,70" fill="#fb923c" stroke="#ea580c" strokeWidth={1.8} />
            <polygon points="208,44 222,34 256,34 242,44" fill="#ffedd5" stroke="#f97316" strokeWidth={1.8} />
          </g>
        )}

        {/* Conversion chain */}
        <rect x={22} y={88} width={118} height={58} rx={8} fill="#fff" stroke={info.color} strokeWidth={2} />
        <text x={81} y={110} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">{info.units[0]}</text>
        <text x={81} y={134} textAnchor="middle" fontSize={16} fontWeight={800} fill={info.color}>{v1.toLocaleString()}</text>

        <text x={156} y={116} textAnchor="middle" fontSize={11} fontWeight={800} fill="#dc2626">×{info.rate}</text>

        <rect x={171} y={88} width={118} height={58} rx={8} fill="#fff" stroke={info.color} strokeWidth={2} />
        <text x={230} y={110} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">{info.units[1]}</text>
        <text x={230} y={134} textAnchor="middle" fontSize={16} fontWeight={800} fill={info.color}>{v2.toLocaleString()}</text>

        <text x={305} y={116} textAnchor="middle" fontSize={11} fontWeight={800} fill="#dc2626">×{info.rate}</text>

        <rect x={320} y={88} width={118} height={58} rx={8} fill="#fff" stroke={info.color} strokeWidth={2} />
        <text x={379} y={110} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">{info.units[2]}</text>
        <text x={379} y={134} textAnchor="middle" fontSize={14} fontWeight={800} fill={info.color}>{v3.toLocaleString()}</text>

        <rect x={22} y={158} width={416} height={28} rx={7} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.2} />
        <text x={230} y={176} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a">{info.desc}</text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#fefce8', borderRadius: 10, border: '1px solid #fde047', fontSize: 13, color: '#854d0e' }}>
        💡 <b>记忆技巧：</b>1 维进率 <b>10</b>（1 个零），2 维进率 <b>100</b>（2 个零），3 维进率 <b>1000</b>（3 个零）！
      </div>
    </div>
  );
}
