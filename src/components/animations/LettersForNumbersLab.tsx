'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function LettersForNumbersLab() {
  const [a, setA] = useState(5);
  const aSq = a * a;
  const twoA = 2 * a;

  const cell = Math.min(20, Math.floor(110 / Math.max(a, 1)));
  const gridSize = a * cell;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>用字母表示数 · a² vs 2a 辨析台</span>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 14, fontWeight: 700, color: '#334155' }}>
          拖动滑块改变字母 a 的值：<span style={{ color: '#2563eb', fontSize: 18 }}>a = {a}</span>
          <input type="range" min={1} max={8} value={a} onChange={(e) => setA(Number(e.target.value))} style={{ width: '100%', marginTop: 4 }} />
        </label>
      </div>

      <svg viewBox="0 0 460 220" width="100%" style={{ maxHeight: 245, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {/* Left: a^2 grid */}
        <rect x={20} y={18} width={200} height={184} rx={10} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.8} />
        <text x={120} y={40} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d4ed8">a² = a × a = {aSq}</text>
        <text x={120} y={56} textAnchor="middle" fontSize={11} fill="#475569">（边长 {a} 的正方形面积）</text>
        <g transform={`translate(${120 - gridSize / 2}, ${126 - gridSize / 2})`}>
          {Array.from({ length: a }).map((_, r) =>
            Array.from({ length: a }).map((_, c) => (
              <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell - 1.5} height={cell - 1.5} rx={2} fill="#3b82f6" opacity={0.85} />
            ))
          )}
        </g>

        {/* Right: 2a two bars */}
        <rect x={240} y={18} width={200} height={184} rx={10} fill="#fff7ed" stroke="#f97316" strokeWidth={1.8} />
        <text x={340} y={40} textAnchor="middle" fontSize={14} fontWeight={800} fill="#c2410c">2a = a + a = {twoA}</text>
        <text x={340} y={56} textAnchor="middle" fontSize={11} fill="#475569">（两段长 {a} 的线段拼在一起）</text>
        <g transform={`translate(${340 - gridSize / 2}, 106)`}>
          {Array.from({ length: a }).map((_, c) => (
            <rect key={`r0-${c}`} x={c * cell} y={0} width={cell - 1.5} height={18} rx={3} fill="#f97316" opacity={0.88} />
          ))}
          {Array.from({ length: a }).map((_, c) => (
            <rect key={`r1-${c}`} x={c * cell} y={24} width={cell - 1.5} height={18} rx={3} fill="#fb923c" opacity={0.88} />
          ))}
        </g>

        {/* Verdict */}
        <text x={230} y={114} textAnchor="middle" fontSize={20} fontWeight={800} fill={aSq === twoA ? '#16a34a' : '#dc2626'}>
          {aSq === twoA ? '=' : '≠'}
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: aSq === twoA ? '#ecfdf5' : '#fef2f2', borderRadius: 10, border: `1.5px solid ${aSq === twoA ? '#10b981' : '#f87171'}`, fontSize: 13.5, color: aSq === twoA ? '#065f46' : '#991b1b' }}>
        {aSq === twoA
          ? `✨ 发现特例！只有当 a = 2（或 a = 0）时，a² 和 2a 刚好相等（${aSq} = ${twoA}）。`
          : `⚠️ 当 a = ${a} 时，a² = ${aSq}，2a = ${twoA}，它们相差 ${Math.abs(aSq - twoA)}！千万别把 a² 当成 2a！`}
      </div>
    </div>
  );
}
