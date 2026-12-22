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

const referencesByExp: Record<string, { name: string; value: number; unit: string; color: string }[]> = {
  paper: [
    { name: '教学楼', value: 20, unit: '米', color: '#fbbf24' },
    { name: '上海中心大厦', value: 632, unit: '米', color: '#38bdf8' },
    { name: '珠峰', value: 8848, unit: '米', color: '#a78bfa' },
  ],
  rice: [
    { name: '1袋米', value: 25, unit: 'kg', color: '#86efac' },
    { name: '1吨', value: 1000, unit: 'kg', color: '#fbbf24' },
    { name: '小轿车重', value: 1500, unit: 'kg', color: '#f87171' },
  ],
  hand: [
    { name: '长江全长', value: 6300, unit: 'km', color: '#38bdf8' },
    { name: '地球赤道', value: 40000, unit: 'km', color: '#f87171' },
    { name: '赤道2圈', value: 80000, unit: 'km', color: '#a78bfa' },
  ],
};

function calcResult(expId: string, count: number): { value: number; unit: string } {
  if (expId === 'paper') {
    const cm = (count / 100) * 1;
    return { value: Math.round((cm / 100) * 100) / 100, unit: '米' };
  }
  if (expId === 'rice') {
    const g = (count / 100) * 2;
    return { value: Math.round((g / 1000) * 100) / 100, unit: '千克' };
  }
  const m = (count / 10) * 10;
  return { value: Math.round((m / 1000) * 100) / 100, unit: '千米' };
}

function formatShortVal(val: number, unit: string): string {
  if (val >= 10000) {
    return `${Number((val / 10000).toFixed(2))}万${unit}`;
  }
  return `${val.toLocaleString()}${unit}`;
}

export default function HowBig100MLab() {
  const [expIdx, setExpIdx] = useState(0);
  const [magIdx, setMagIdx] = useState(6);
  const [scaleMode, setScaleMode] = useState<'linear' | 'log'>('linear');

  const exp = experiments[expIdx];
  const mag = magnitudes[magIdx];
  const result = calcResult(exp.id, mag.value);
  const refs = referencesByExp[exp.id];

  // Uniform axis maximum = max(current result, largest reference, 1亿 benchmark)
  const benchmark100M = exp.id === 'paper' ? 10000 : exp.id === 'rice' ? 2000 : 100000;
  const maxRef = Math.max(...refs.map((r) => r.value));
  const axisMax = Math.max(result.value, maxRef, benchmark100M);
  const barMaxHeight = 200;

  const toHeight = (v: number): number => {
    if (v <= 0) return 0;
    if (scaleMode === 'log') {
      const logMin = Math.log10(0.1);
      const logMax = Math.log10(axisMax);
      const ratio = Math.max(0, (Math.log10(Math.max(v, 0.1)) - logMin) / (logMax - logMin));
      return Math.max(ratio * barMaxHeight, 4);
    }
    return Math.max((v / axisMax) * barMaxHeight, 3);
  };

  const barH = toHeight(result.value);
  const baseLineY = 278;

  // Comparison highlight note
  const compareNote = (() => {
    if (exp.id === 'paper') {
      const ratio = result.value / 8848;
      return ratio >= 1
        ? `约为珠峰（8,848 米）的 ${ratio.toFixed(2)} 倍！`
        : `约为珠峰（8,848 米）的 ${(ratio * 100).toFixed(2)}%`;
    }
    if (exp.id === 'rice') {
      const bags = result.value / 25;
      return `相当于约 ${bags >= 10 ? Math.round(bags) : bags.toFixed(1)} 袋大米（每袋 25kg）`;
    }
    const laps = result.value / 40000;
    return laps >= 1
      ? `能绕地球赤道（4 万 km）约 ${laps.toFixed(2)} 圈！`
      : `约为地球赤道（4 万 km）的 ${(laps * 100).toFixed(2)}%`;
  })();

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 700, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>1亿有多大？推算实验室</span>
      </div>

      {/* 实验主题切换 */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        {experiments.map((e, i) => (
          <button
            key={e.id}
            onClick={() => setExpIdx(i)}
            style={{
              padding: '6px 14px', borderRadius: 8, border: i === expIdx ? '2px solid #2563eb' : '1px solid #cbd5e1',
              background: i === expIdx ? '#dbeafe' : '#f8fafc', cursor: 'pointer', fontSize: 14, fontWeight: 600,
              color: i === expIdx ? '#1e40af' : '#334155',
            }}
          >
            {e.icon} {e.name}
          </button>
        ))}

        {/* 坐标比例切换 */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4, background: '#f1f5f9', padding: 3, borderRadius: 8 }}>
          <button
            onClick={() => setScaleMode('linear')}
            style={{
              padding: '4px 10px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600,
              background: scaleMode === 'linear' ? '#2563eb' : 'transparent',
              color: scaleMode === 'linear' ? '#fff' : '#475569',
            }}
          >
            真实比例
          </button>
          <button
            onClick={() => setScaleMode('log')}
            style={{
              padding: '4px 10px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600,
              background: scaleMode === 'log' ? '#2563eb' : 'transparent',
              color: scaleMode === 'log' ? '#fff' : '#475569',
            }}
          >
            放大看小柱
          </button>
        </div>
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
      <svg viewBox="0 0 600 326" width="100%" style={{ maxHeight: 340, background: '#f0f9ff', borderRadius: 12, border: '1px solid #bae6fd' }}>
        {/* 标题 */}
        <text x={300} y={24} textAnchor="middle" fontSize={14} fill="#1e3a8a" fontWeight={700}>
          {exp.desc} → {mag.label} ≈ {result.value.toLocaleString()}{result.unit}
        </text>
        <text x={300} y={42} textAnchor="middle" fontSize={11} fill="#64748b">
          {scaleMode === 'linear' ? '当前：真实线性比例（柱高严格按数值倍数计算）' : '当前：对数放大比例（方便看清较小的数量级与参照物）'}
        </text>

        {/* 水平参考网格线 */}
        {[0.25, 0.5, 0.75, 1].map((t) => {
          const y = baseLineY - t * barMaxHeight;
          return (
            <g key={t}>
              <line x1={52} y1={y} x2={568} y2={y} stroke="#dbeafe" strokeWidth={1} strokeDasharray="4 3" />
              {scaleMode === 'linear' && (
                <text x={48} y={y + 4} textAnchor="end" fontSize={9.5} fill="#94a3b8">
                  {formatShortVal(Math.round(axisMax * t), '')}
                </text>
              )}
            </g>
          );
        })}

        {/* 动态主柱 */}
        <rect x={80} y={baseLineY - barH} width={76} height={barH} rx={4} fill="#2563eb" opacity={0.9} />
        <text x={118} y={baseLineY - barH - 6} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1e3a8a">
          {formatShortVal(result.value, exp.id === 'rice' ? 'kg' : exp.id === 'hand' ? 'km' : 'm')}
        </text>
        <text x={118} y={baseLineY + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e40af">{mag.label}</text>
        <text x={118} y={baseLineY + 32} textAnchor="middle" fontSize={10} fill="#64748b">当前实验</text>

        {/* 同量纲参照物对比条 */}
        {refs.map((ref, i) => {
          const rH = toHeight(ref.value);
          const x = 212 + i * 120;
          return (
            <g key={ref.name}>
              <rect x={x} y={baseLineY - rH} width={68} height={rH} rx={4} fill={ref.color} opacity={0.85} />
              <text x={x + 34} y={baseLineY - rH - 6} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="#334155">
                {formatShortVal(ref.value, ref.unit)}
              </text>
              <text x={x + 34} y={baseLineY + 17} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#475569">{ref.name}</text>
              <text x={x + 34} y={baseLineY + 32} textAnchor="middle" fontSize={10} fill="#94a3b8">参照物</text>
            </g>
          );
        })}

        {/* 底轴线 */}
        <line x1={52} y1={baseLineY} x2={568} y2={baseLineY} stroke="#64748b" strokeWidth={1.5} />
      </svg>

      {/* 结论卡片 */}
      <div style={{ marginTop: 12, padding: '12px 16px', background: '#fef9c3', borderRadius: 10, border: '1px solid #fde047' }}>
        <p style={{ margin: 0, fontSize: 14, color: '#854d0e', lineHeight: 1.6 }}>
          💡 <b>算理：</b>{exp.desc}，{mag.label}是它的 {(mag.value / exp.base).toLocaleString()} 倍，结果 ≈ <b>{result.value.toLocaleString()}{result.unit}</b>（{compareNote}）。
        </p>
      </div>
    </div>
  );
}