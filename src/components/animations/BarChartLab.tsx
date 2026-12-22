'use client';

import React, { useState } from 'react';
import { Sparkles, Plus, Minus } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const CLUBS = [
  { name: '篮球', color: '#f97316' },
  { name: '编程', color: '#2563eb' },
  { name: '绘画', color: '#16a34a' },
  { name: '合唱', color: '#8b5cf6' },
];

export default function BarChartLab() {
  const [counts, setCounts] = useState([18, 24, 15, 12]);
  const [unitPerGrid, setUnitPerGrid] = useState<2 | 5 | 10>(5);

  const change = (i: number, delta: number) => {
    setCounts((prev) => prev.map((v, idx) => (idx === i ? Math.max(0, Math.min(40, v + delta)) : v)));
  };

  const maxVal = Math.max(...counts, unitPerGrid * 4);
  const gridCount = Math.ceil(maxVal / unitPerGrid);
  const yTop = 28;
  const yBot = 200;
  const chartH = yBot - yTop;
  const axisMax = gridCount * unitPerGrid;
  const total = counts.reduce((a, b) => a + b, 0);

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>智能条形统计图工坊</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>1 格代表几人：</span>
        {([2, 5, 10] as const).map((u) => (
          <button key={u} onClick={() => setUnitPerGrid(u)} style={{
            padding: '5px 12px', borderRadius: 8, border: unitPerGrid === u ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: unitPerGrid === u ? '#dbeafe' : '#fff', color: unitPerGrid === u ? '#1e40af' : '#334155', fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>1格 = {u}人</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {CLUBS.map((c, i) => (
          <div key={c.name} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, padding: '4px 8px' }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: c.color }}>{c.name}</span>
            <button onClick={() => change(i, -1)} style={{ border: 'none', background: '#e2e8f0', borderRadius: 4, cursor: 'pointer', padding: 2 }}><Minus size={12} /></button>
            <span style={{ fontSize: 12.5, fontWeight: 700, minWidth: 18, textAlign: 'center' }}>{counts[i]}</span>
            <button onClick={() => change(i, 1)} style={{ border: 'none', background: '#e2e8f0', borderRadius: 4, cursor: 'pointer', padding: 2 }}><Plus size={12} /></button>
          </div>
        ))}
      </div>

      <svg viewBox="0 0 460 236" width="100%" style={{ maxHeight: 260, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={245} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e3a8a">校园最喜欢的社团人数统计图（1格={unitPerGrid}人）</text>

        {/* Grid lines & Y labels */}
        {Array.from({ length: gridCount + 1 }).map((_, g) => {
          const val = g * unitPerGrid;
          const y = yBot - (val / axisMax) * chartH;
          return (
            <g key={g}>
              <line x1={52} y1={y} x2={428} y2={y} stroke={g === 0 ? '#334155' : '#cbd5e1'} strokeWidth={g === 0 ? 2 : 1} strokeDasharray={g === 0 ? undefined : '4 3'} />
              <text x={44} y={y + 4} textAnchor="end" fontSize={11} fill="#475569">{val}</text>
            </g>
          );
        })}
        <line x1={52} y1={yTop} x2={52} y2={yBot} stroke="#334155" strokeWidth={2} />

        {/* Bars */}
        {CLUBS.map((c, i) => {
          const v = counts[i];
          const bh = (v / axisMax) * chartH;
          const x = 82 + i * 86;
          return (
            <g key={c.name}>
              <rect x={x} y={yBot - bh} width={48} height={bh} rx={4} fill={c.color} opacity={0.9} />
              <text x={x + 24} y={yBot - bh - 5} textAnchor="middle" fontSize={12} fontWeight={700} fill={c.color}>{v}人</text>
              <text x={x + 24} y={yBot + 18} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="#334155">{c.name}</text>
            </g>
          );
        })}
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#fefce8', borderRadius: 10, border: '1px solid #fde047', fontSize: 13, color: '#854d0e' }}>
        💡 读图要点：共调查 <b>{total}</b> 人，当前每格代表 <b>{unitPerGrid}</b> 人。最多与最少相差 <b>{Math.max(...counts) - Math.min(...counts)}</b> 人——读数一定要先看纵轴刻度！
      </div>
    </div>
  );
}
