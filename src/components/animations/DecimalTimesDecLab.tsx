'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PRESETS = [
  { label: '常规：2.4 × 0.8', a: '2.4', b: '0.8' },
  { label: '补0占位：0.56 × 0.04', a: '0.56', b: '0.04' },
  { label: '乘小于1：3.2 × 0.5', a: '3.2', b: '0.5' },
];

export default function DecimalTimesDecLab() {
  const [pi, setPi] = useState(1);
  const p = PRESETS[pi];

  const decA = (p.a.split('.')[1] || '').length;
  const decB = (p.b.split('.')[1] || '').length;
  const totalDec = decA + decB;
  const intA = Math.round(Number(p.a) * Math.pow(10, decA));
  const intB = Math.round(Number(p.b) * Math.pow(10, decB));
  const intProd = intA * intB;
  const intProdStr = String(intProd);
  const padZeros = Math.max(0, totalDec - intProdStr.length);
  const exactStr = (intProd / Math.pow(10, totalDec)).toFixed(totalDec);
  const cleanStr = Number(exactStr).toString();
  const isSmaller = Number(p.b) < 1;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>小数乘小数 · 位数相加实验室</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {PRESETS.map((pr, i) => (
          <button key={pr.label} onClick={() => setPi(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: pi === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: pi === i ? '#dbeafe' : '#fff', color: pi === i ? '#1e40af' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{pr.label}</button>
        ))}
      </div>

      <svg viewBox="0 0 460 222" width="100%" style={{ maxHeight: 245, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {/* Step 1 */}
        <rect x={24} y={20} width={196} height={54} rx={8} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.8} />
        <text x={122} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">① 因数小数位数相加</text>
        <text x={122} y={62} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#0f172a">{decA} 位 + {decB} 位 = {totalDec} 位</text>

        {/* Step 2 */}
        <rect x={240} y={20} width={196} height={54} rx={8} fill="#fffbeb" stroke="#f59e0b" strokeWidth={1.8} />
        <text x={338} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">② 先按整数算出积</text>
        <text x={338} y={62} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#0f172a">{intA} × {intB} = {intProd}</text>

        {/* Step 3 */}
        <rect x={24} y={96} width={412} height={74} rx={10} fill="#ecfdf5" stroke="#10b981" strokeWidth={2} />
        <text x={230} y={118} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065f46">
          ③ 从右边数 {totalDec} 位点小数点{padZeros > 0 ? `（位数不够，前面补 ${padZeros} 个 0！）` : ''}
        </text>
        <text x={230} y={152} textAnchor="middle" fontSize={26} fontWeight={800} fontFamily="ui-monospace, monospace" fill="#0f172a">
          {p.a} × {p.b} = <tspan fill="#dc2626">{exactStr}</tspan>
          {exactStr !== cleanStr && <tspan fontSize={18} fill="#059669"> = {cleanStr}</tspan>}
        </text>

        {/* Size warning */}
        <rect x={44} y={182} width={372} height={28} rx={7} fill={isSmaller ? '#fef3c7' : '#e0f2fe'} stroke={isSmaller ? '#f59e0b' : '#38bdf8'} strokeWidth={1.2} />
        <text x={230} y={200} textAnchor="middle" fontSize={12} fontWeight={700} fill={isSmaller ? '#92400e' : '#0369a1'}>
          {isSmaller ? `⚠️ 因为 ${p.b} < 1，所以积 ${cleanStr} 反而比 ${p.a} 小！` : `✅ 因为 ${p.b} > 1，所以积比 ${p.a} 大。`}
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#fefce8', borderRadius: 10, border: '1px solid #fde047', fontSize: 13, color: '#854d0e' }}>
        💡 <b>避坑指南：</b>像 0.56 × 0.04 整数积只有 3 位（224），却要数 4 位小数，必须在前面补 0 写成 <b>0.0224</b>！
      </div>
    </div>
  );
}
