'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function OddEvenLab() {
  const [a, setA] = useState(5);
  const [b, setB] = useState(7);
  const [op, setOp] = useState<'+' | '×'>('+');

  const isEven = (n: number) => n % 2 === 0;
  const res = op === '+' ? a + b : a * b;
  const tag = (n: number) => (isEven(n) ? '偶数' : '奇数');

  const renderPairs = (n: number, ox: number, color: string, label: string) => {
    const pairs = Math.floor(n / 2);
    const hasTail = n % 2 === 1;
    return (
      <g>
        <text x={ox + 56} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
          {label} = {n}（{tag(n)}）
        </text>
        {Array.from({ length: pairs }).map((_, i) => {
          const y = 40 + i * 24;
          return (
            <g key={i}>
              <rect x={ox + 28} y={y} width={56} height={19} rx={9} fill={color + '22'} stroke={color} strokeWidth={1.2} />
              <circle cx={ox + 42} cy={y + 9.5} r={6} fill={color} />
              <circle cx={ox + 70} cy={y + 9.5} r={6} fill={color} />
            </g>
          );
        })}
        {hasTail && (
          <g>
            <circle cx={ox + 42} cy={40 + pairs * 24 + 9.5} r={7} fill="#dc2626" />
            <text x={ox + 56} y={40 + pairs * 24 + 13} fontSize={10} fontWeight={700} fill="#dc2626">多1个!</text>
          </g>
        )}
      </g>
    );
  };

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>奇数和偶数 · 两两配对探索台</span>
      </div>

      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 12, alignItems: 'center' }}>
        <label style={{ flex: 1, minWidth: 140, fontSize: 13, fontWeight: 700, color: '#1e40af' }}>
          数 A：{a}（{tag(a)}）
          <input type="range" min={0} max={10} value={a} onChange={(e) => setA(+e.target.value)} style={{ width: '100%' }} />
        </label>
        <div style={{ display: 'flex', gap: 6 }}>
          {(['+', '×'] as const).map((o) => (
            <button key={o} onClick={() => setOp(o)} style={{
              padding: '6px 14px', borderRadius: 8, border: op === o ? '2px solid #2563eb' : '1px solid #cbd5e1',
              background: op === o ? '#dbeafe' : '#fff', fontWeight: 800, fontSize: 16, cursor: 'pointer',
            }}>{o}</button>
          ))}
        </div>
        <label style={{ flex: 1, minWidth: 140, fontSize: 13, fontWeight: 700, color: '#c2410c' }}>
          数 B：{b}（{tag(b)}）
          <input type="range" min={0} max={10} value={b} onChange={(e) => setB(+e.target.value)} style={{ width: '100%' }} />
        </label>
      </div>

      <svg viewBox="0 0 460 218" width="100%" style={{ maxHeight: 240, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {renderPairs(a, 24, '#2563eb', 'A')}
        <text x={174} y={106} textAnchor="middle" fontSize={26} fontWeight={800} fill="#475569">{op}</text>
        {renderPairs(b, 200, '#f97316', 'B')}

        {/* Result card */}
        <rect x={338} y={54} width={104} height={96} rx={10} fill={isEven(res) ? '#dcfce7' : '#fee2e2'} stroke={isEven(res) ? '#16a34a' : '#dc2626'} strokeWidth={2.5} />
        <text x={390} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#475569">结果</text>
        <text x={390} y={114} textAnchor="middle" fontSize={24} fontWeight={800} fill={isEven(res) ? '#166534' : '#991b1b'}>{res}</text>
        <text x={390} y={136} textAnchor="middle" fontSize={13} fontWeight={800} fill={isEven(res) ? '#16a34a' : '#dc2626'}>{tag(res)}</text>

        <rect x={30} y={178} width={400} height={28} rx={7} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.2} />
        <text x={230} y={196} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1e3a8a">
          规律：{tag(a)} {op} {tag(b)} = {tag(res)}（记住：0 也是偶数！）
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#fefce8', borderRadius: 10, border: '1px solid #fde047', fontSize: 13, color: '#854d0e' }}>
        💡 <b>秒记口诀：</b>加减法「<b>同偶异奇</b>」（奇+奇=偶，偶+偶=偶，奇+偶=奇）；乘法「<b>有偶则偶，全奇才奇</b>」。
      </div>
    </div>
  );
}
