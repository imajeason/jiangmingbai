'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export default function SameDenomAddSubG5Lab() {
  const [den, setDen] = useState(8);
  const [a, setA] = useState(3);
  const [b, setB] = useState(1);
  const [op, setOp] = useState<'+' | '−'>('+');

  const rawNum = op === '+' ? a + b : Math.max(0, a - b);
  const g = gcd(rawNum, den);
  const simpN = rawNum / g;
  const simpD = den / g;
  const canReduce = rawNum > 0 && g > 1;

  const barW = 360;
  const x0 = 50;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>同分母分数加减 · 别忘最后约分！</span>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12, alignItems: 'center' }}>
        <label style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>
          分母：{den}
          <input type="range" min={4} max={12} step={2} value={den} onChange={(e) => { const d = +e.target.value; setDen(d); setA(Math.min(a, d - 1)); setB(Math.min(b, d - 1)); }} style={{ width: 90, marginLeft: 6 }} />
        </label>
        <label style={{ fontSize: 13, fontWeight: 700, color: '#2563eb' }}>
          分子A：{a}
          <input type="range" min={1} max={den - 1} value={a} onChange={(e) => setA(+e.target.value)} style={{ width: 80, marginLeft: 6 }} />
        </label>
        <div style={{ display: 'flex', gap: 4 }}>
          {(['+', '−'] as const).map((o) => (
            <button key={o} onClick={() => setOp(o)} style={{
              padding: '4px 12px', borderRadius: 6, border: op === o ? '2px solid #2563eb' : '1px solid #cbd5e1',
              background: op === o ? '#dbeafe' : '#fff', fontWeight: 800, fontSize: 15, cursor: 'pointer',
            }}>{o}</button>
          ))}
        </div>
        <label style={{ fontSize: 13, fontWeight: 700, color: '#ea580c' }}>
          分子B：{b}
          <input type="range" min={1} max={op === '−' ? a : den - 1} value={Math.min(b, op === '−' ? a : den - 1)} onChange={(e) => setB(+e.target.value)} style={{ width: 80, marginLeft: 6 }} />
        </label>
      </div>

      <svg viewBox="0 0 460 198" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        <text x={230} y={28} textAnchor="middle" fontSize={18} fontWeight={800} fill="#1e3a8a">
          {a}/{den} {op} {b}/{den} = {rawNum}/{den}
          {canReduce && <tspan fill="#059669"> = {simpN}/{simpD}（约分！）</tspan>}
        </text>

        {/* Visual bar */}
        {Array.from({ length: den }).map((_, i) => {
          let fill = '#e2e8f0';
          if (op === '+') {
            if (i < a) fill = '#3b82f6';
            else if (i < a + b) fill = '#f97316';
          } else {
            if (i < rawNum) fill = '#10b981';
            else if (i < a) fill = '#fca5a5';
          }
          return <rect key={i} x={x0 + (i / den) * barW} y={62} width={barW / den - 2} height={48} rx={4} fill={fill} />;
        })}
        <text x={230} y={132} textAnchor="middle" fontSize={12} fontWeight={600} fill="#475569">
          {op === '+' ? `蓝色 ${a} 格 + 橙色 ${b} 格 = 一共 ${rawNum} 格（每格都是 1/${den}）` : `原来 ${a} 格 − 划掉 ${b} 格 = 剩下 ${rawNum} 格（每格都是 1/${den}）`}
        </text>

        <rect x={44} y={148} width={372} height={34} rx={8} fill={canReduce ? '#fef3c7' : '#ecfdf5'} stroke={canReduce ? '#f59e0b' : '#10b981'} strokeWidth={1.6} />
        <text x={230} y={170} textAnchor="middle" fontSize={13} fontWeight={700} fill={canReduce ? '#92400e' : '#065f46'}>
          {canReduce
            ? `✨ 五年级新要求：${rawNum}/${den} 还能约分！上下同 ÷${g} 得最简分数 ${simpN}/${simpD}`
            : `✅ ${rawNum}/${den} 已是最简形式！`}
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13, color: '#1e40af', display: 'flex', gap: 8, alignItems: 'center' }}>
        <CheckCircle2 size={16} color="#2563eb" style={{ flexShrink: 0 }} />
        <span>口诀：<b>分母不变，分子相加减，结果必须约到最简！</b>千万别把分母也加起来。</span>
      </div>
    </div>
  );
}
