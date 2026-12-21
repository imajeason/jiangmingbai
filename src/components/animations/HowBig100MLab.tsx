'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const experiments = [
  { id: 'paper', name: '叠纸高度', unit: '米', icon: '📄', base: 100, baseVal: 1, desc: '100张纸≈1厘米' },
  { id: 'rice', name: '大米重量', unit: '千克', icon: '🍚', base: 100, baseVal: 2, desc: '100粒米≈2克' },
  { id: 'hand', name: '手拉手长度', unit: '千米', icon: '🤝', base: 10, baseVal: 10, desc: '10人手拉手≈10米' },
];

const magnitudes = [
  { label: '1百', value: 100 },
  { label: '1千', value: 1000 },
  { label: '1万', value: 10000 },
  { label: '10万', value: 100000 },
  { label: '100万', value: 1000000 },
  { label: '1千万', value: 10000000 },
  { label: '1亿', value: 100000000 },
];

const references = [
  { name: '教室(3米)', meters: 3, color: '#86efac' },
  { name: '教学楼(20米)', meters: 20, color: '#fbbf24' },
  { name: '珠峰(8848米)', meters: 8848, color: '#a78bfa' },
  { name: '地球赤道(4万km)', meters: 40000000, color: '#f87171' },
];

function calcResult(expId: string, count: number): { value: number; unit: string } {
  if (expId === 'paper') {
    const cm = (count / 100) * 1;
    return { value: Math.round(cm / 100 * 100) / 100, unit: '米' };
  }
  if (expId === 'rice') {
    const g = (count / 100) * 2;
    return { value: Math.round(g / 1000 * 100) / 100, unit: '千克' };
  }
  const m = (count / 10) * 10;
  return { value: Math.round(m / 1000 * 100) / 100, unit: '千米' };
}

function getMeters(expId: string, count: number): number {
  if (expId === 'paper') return (count / 100) * 0.01;
  if (expId === 'rice') return 0;
  return (count / 10) * 10;
}

export default function HowBig100MLab() {
  const [expIdx, setExpIdx] = useState(0);
  const [magIdx, setMagIdx] = useState(6);

  const exp = experiments[expIdx];
  const mag = magnitudes[magIdx];
  const result = calcResult(exp.id, mag.value);
  const meters = getMeters(exp.id, mag.value);

  const barMaxHeight = 200;
  let barRatio = 0;
  if (exp.id === 'paper') {
    barRatio = Math.min(meters / 10000, 1);
  } else if (exp.id === 'hand') {
    barRatio = Math.min(meters / 40000000, 1);
  } else {
    const kg = result.value;
    barRatio = Math.min(kg / 2000, 1);
  }
  const barH = Math.max(barRatio * barMaxHeight, 8);

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 700, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>1亿有多大？推算实验室</span>
      </div>

      {/* 实验主题切换 */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {experiments.map((e, i) => (
          <button
            key={e.id}
            onClick={() => setExpIdx(i)}
            style={{
              padding: '6px 14px', borderRadius: 8, border: i === expIdx ? '2px solid #2563eb' : '1px solid #cbd5e1',
              background: i === expIdx ? '#dbeafe' : '#f8fafc', cursor: 'pointer', fontSize: 14, fontWeight: 600,
            }}
          >
            {e.icon} {e.name}
          </button>
        ))}
      </div>

      {/* 滑块 */}
      <div style={{ marginBottom: 12 }}>
        <input
          type="range" min={0} max={6} value={magIdx}
          onChange={(ev) => setMagIdx(Number(ev.target.value))}
          style={{ width: '100%', accentColor: '#2563eb' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b' }}>
          {magnitudes.map((m) => <span key={m.label}>{m.label}</span>)}
        </div>
      </div>

      {/* SVG 可视化 */}
      <svg viewBox="0 0 600 320" width="100%" style={{ maxHeight: 340, background: '#f0f9ff', borderRadius: 12, border: '1px solid #bae6fd' }}>
        {/* 标题 */}
        <text x={300} y={24} textAnchor="middle" fontSize={14} fill="#1e3a8a" fontWeight={700}>
          {exp.desc} → {mag.label}{exp.name === '大米重量' ? '≈' : ''}{result.value.toLocaleString()}{result.unit}
        </text>

        {/* 动态柱 */}
        <rect x={60} y={280 - barH} width={80} height={barH} rx={4} fill="#3b82f6" opacity={0.85} />
        <text x={100} y={295} textAnchor="middle" fontSize={12} fill="#1e40af">{mag.label}</text>

        {/* 参照物对比条 */}
        {exp.id !== 'rice' && references.map((ref, i) => {
          const refRatio = Math.min(ref.meters / (exp.id === 'paper' ? 10000 : 40000000), 1);
          const refH = Math.max(refRatio * barMaxHeight, 4);
          return (
            <g key={ref.name}>
              <rect x={200 + i * 100} y={280 - refH} width={50} height={refH} rx={3} fill={ref.color} opacity={0.7} />
              <text x={225 + i * 100} y={295} textAnchor="middle" fontSize={10} fill="#475569">{ref.name}</text>
            </g>
          );
        })}

        {/* 大米模式：重量对比 */}
        {exp.id === 'rice' && (
          <g>
            {[{ n: '1袋米(25kg)', v: 25 }, { n: '1吨', v: 1000 }, { n: '2吨', v: 2000 }].map((ref, i) => {
              const rH = Math.max((ref.v / 2000) * barMaxHeight, 4);
              return (
                <g key={ref.n}>
                  <rect x={200 + i * 130} y={280 - rH} width={60} height={rH} rx={3} fill={['#86efac', '#fbbf24', '#f87171'][i]} opacity={0.7} />
                  <text x={230 + i * 130} y={295} textAnchor="middle" fontSize={10} fill="#475569">{ref.n}</text>
                </g>
              );
            })}
          </g>
        )}

        {/* 刻度线 */}
        <line x1={50} y1={280} x2={570} y2={280} stroke="#94a3b8" strokeWidth={1} />
      </svg>

      {/* 结论卡片 */}
      <div style={{ marginTop: 12, padding: '12px 16px', background: '#fef9c3', borderRadius: 10, border: '1px solid #fde047' }}>
        <p style={{ margin: 0, fontSize: 14, color: '#854d0e', lineHeight: 1.6 }}>
          💡 <b>算理：</b>{exp.desc}，{mag.label}是它的 {mag.value / exp.base} 倍，所以结果 = {result.value.toLocaleString()}{result.unit}。
          {magIdx === 6 && ' 1亿真大！通过推算我们能感受到巨大的数量级！'}
        </p>
      </div>
    </div>
  );
}