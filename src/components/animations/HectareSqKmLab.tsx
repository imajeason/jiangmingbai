'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const UNITS = [
  { key: 'm2', label: '平方米 (m²)', side: '1 米 × 1 米', example: '大约 1 张方桌桌面', factorFromM2: 1, color: '#3b82f6' },
  { key: 'ha', label: '公顷 (hm²)', side: '100 米 × 100 米', example: '大约 1 个标准足球场/小学操场', factorFromM2: 10000, color: '#10b981' },
  { key: 'km2', label: '平方千米 (km²)', side: '1000 米 × 1000 米', example: '大约 1 个大型社区或城市片区', factorFromM2: 1000000, color: '#f97316' },
];

export default function HectareSqKmLab() {
  const [val, setVal] = useState(2);
  const [fromIdx, setFromIdx] = useState(2); // 默认从平方千米换算
  const fromUnit = UNITS[fromIdx];
  const m2 = val * fromUnit.factorFromM2;
  const ha = m2 / 10000;
  const km2 = m2 / 1000000;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>公顷和平方千米 · 进率阶梯台</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10, alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>选择起始单位：</span>
        {UNITS.map((u, i) => (
          <button key={u.key} onClick={() => setFromIdx(i)} style={{
            padding: '5px 12px', borderRadius: 8, border: fromIdx === i ? `2px solid ${u.color}` : '1px solid #cbd5e1',
            background: fromIdx === i ? u.color + '20' : '#fff', color: fromIdx === i ? u.color : '#334155', fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>{u.label}</button>
        ))}
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 13.5, fontWeight: 700, color: '#334155' }}>
          数值：<span style={{ color: fromUnit.color }}>{val} {fromUnit.label}</span>
          <input type="range" min={1} max={10} value={val} onChange={(e) => setVal(+e.target.value)} style={{ width: '100%', marginTop: 4 }} />
        </label>
      </div>

      <svg viewBox="0 0 460 198" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {/* Three tier boxes */}
        <rect x={16} y={32} width={128} height={88} rx={10} fill="#eff6ff" stroke="#3b82f6" strokeWidth={fromIdx === 0 ? 3 : 1.5} />
        <text x={80} y={54} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1d4ed8">平方米 (m²)</text>
        <text x={80} y={84} textAnchor="middle" fontSize={15} fontWeight={800} fill="#0f172a">{m2.toLocaleString()}</text>
        <text x={80} y={106} textAnchor="middle" fontSize={10} fill="#64748b">1m × 1m</text>

        <rect x={166} y={32} width={128} height={88} rx={10} fill="#ecfdf5" stroke="#10b981" strokeWidth={fromIdx === 1 ? 3 : 1.5} />
        <text x={230} y={54} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#047857">公顷 (hm²)</text>
        <text x={230} y={84} textAnchor="middle" fontSize={16} fontWeight={800} fill="#0f172a">{ha >= 0.01 ? Number(ha.toFixed(4)).toLocaleString() : ha}</text>
        <text x={230} y={106} textAnchor="middle" fontSize={10} fill="#64748b">100m × 100m</text>

        <rect x={316} y={32} width={128} height={88} rx={10} fill="#fff7ed" stroke="#f97316" strokeWidth={fromIdx === 2 ? 3 : 1.5} />
        <text x={380} y={54} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#c2410c">平方千米 (km²)</text>
        <text x={380} y={84} textAnchor="middle" fontSize={16} fontWeight={800} fill="#0f172a">{Number(km2.toFixed(6))}</text>
        <text x={380} y={106} textAnchor="middle" fontSize={10} fill="#64748b">1000m × 1000m</text>

        {/* Conversion arrows */}
        <text x={155} y={70} textAnchor="middle" fontSize={10} fontWeight={800} fill="#dc2626">⇄</text>
        <text x={155} y={24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#dc2626">进率 10000</text>
        <text x={305} y={70} textAnchor="middle" fontSize={10} fontWeight={800} fill="#dc2626">⇄</text>
        <text x={305} y={24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#dc2626">进率 100</text>

        {/* Bottom total bridge */}
        <rect x={36} y={142} width={388} height={38} rx={8} fill="#fefce8" stroke="#f59e0b" strokeWidth={1.5} />
        <text x={230} y={165} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#92400e">
          1 平方千米 = 100 公顷 = 1,000,000 平方米（大化小乘进率，小化大除进率）
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af', display: 'flex', gap: 8, alignItems: 'center' }}>
        <CheckCircle2 size={16} color="#2563eb" style={{ flexShrink: 0 }} />
        <span>生活直觉：{fromUnit.label} 大小 {fromUnit.side}，{fromUnit.example}。</span>
      </div>
    </div>
  );
}
