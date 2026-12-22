'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PRESETS = [
  { label: '风筝：3.5元/只 × 3只', unit: 3.5, count: 3, unitLabel: '元', item: '只' },
  { label: '苹果：4.6元/斤 × 5斤', unit: 4.6, count: 5, unitLabel: '元', item: '斤' },
  { label: '丝带：0.72米/根 × 5根', unit: 0.72, count: 5, unitLabel: '米', item: '根' },
];

export default function DecimalTimesIntLab() {
  const [pi, setPi] = useState(0);
  const [showScale, setShowScale] = useState(true);
  const p = PRESETS[pi];

  const decPlaces = (String(p.unit).split('.')[1] || '').length;
  const factor = Math.pow(10, decPlaces);
  const unitInt = Math.round(p.unit * factor);
  const intProd = unitInt * p.count;
  const rawProd = (intProd / factor).toFixed(decPlaces);
  const cleanProd = Number(rawProd).toString();
  const hasTrailingZero = rawProd !== cleanProd;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>小数乘整数 · 放大还原实验室</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {PRESETS.map((pr, i) => (
          <button key={pr.label} onClick={() => setPi(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: pi === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: pi === i ? '#dbeafe' : '#fff', color: pi === i ? '#1e40af' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{pr.label}</button>
        ))}
      </div>

      <div style={{ marginBottom: 10 }}>
        <button onClick={() => setShowScale((s) => !s)} style={{
          padding: '6px 12px', borderRadius: 8, border: '1.5px solid #f59e0b',
          background: showScale ? '#fef3c7' : '#fff', color: '#92400e', fontWeight: 700, fontSize: 12.5, cursor: 'pointer',
        }}>{showScale ? '已显示「×放大 → ÷还原」步骤' : '点击显示转化步骤'}</button>
      </div>

      <svg viewBox="0 0 460 220" width="100%" style={{ maxHeight: 240, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={24} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e3a8a">
          每份数 {p.unit} {p.unitLabel} × 份数 {p.count} {p.item} = ?
        </text>

        {/* Left: Decimal multiplication */}
        <rect x={28} y={48} width={156} height={110} rx={10} fill="#eff6ff" stroke="#3b82f6" strokeWidth={2} />
        <text x={106} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">小数乘法（原题）</text>
        <text x={106} y={102} textAnchor="middle" fontSize={20} fontWeight={800} fill="#0f172a">{p.unit} × {p.count}</text>
        <text x={106} y={136} textAnchor="middle" fontSize={18} fontWeight={800} fill="#16a34a">= {rawProd}{hasTrailingZero ? ` = ${cleanProd}` : ''}</text>

        {/* Right: Integer multiplication */}
        {showScale && (
          <g>
            <line x1={188} y1={84} x2={270} y2={84} stroke="#f59e0b" strokeWidth={2.5} />
            <polygon points="272,84 263,79 263,89" fill="#f59e0b" />
            <text x={230} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#b45309">×{factor} 变整数</text>

            <rect x={276} y={48} width={156} height={110} rx={10} fill="#fffbeb" stroke="#f59e0b" strokeWidth={2} />
            <text x={354} y={70} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">按整数先算积</text>
            <text x={354} y={102} textAnchor="middle" fontSize={20} fontWeight={800} fill="#0f172a">{unitInt} × {p.count}</text>
            <text x={354} y={136} textAnchor="middle" fontSize={18} fontWeight={800} fill="#ea580c">= {intProd}</text>

            <line x1={270} y1={132} x2={188} y2={132} stroke="#16a34a" strokeWidth={2.5} />
            <polygon points="186,132 195,127 195,137" fill="#16a34a" />
            <text x={230} y={149} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#15803d">÷{factor} 点小数点</text>
          </g>
        )}

        <rect x={44} y={176} width={372} height={30} rx={8} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.5} />
        <text x={230} y={196} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065f46">
          因数有 {decPlaces} 位小数 → 从 {intProd} 右边数 {decPlaces} 位点小数点 → {rawProd}{hasTrailingZero ? `（去末尾0得 ${cleanProd}）` : ''}
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af', display: 'flex', gap: 8, alignItems: 'center' }}>
        <CheckCircle2 size={16} color="#2563eb" style={{ flexShrink: 0 }} />
        <span>口诀：<b>先乘后点再化简</b>——末尾有 0 时，必须<b>先点上小数点</b>，再把小数部分末尾的 0 去掉！</span>
      </div>
    </div>
  );
}
