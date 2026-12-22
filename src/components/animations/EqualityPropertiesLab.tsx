'use client';

import React, { useState } from 'react';
import { Sparkles, Scale } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function EqualityPropertiesLab() {
  const [delta, setDelta] = useState(0);
  const [mult, setMult] = useState(1);

  const leftVal = (3 + delta) * mult;
  const rightVal = (3 + delta) * mult;
  const isZero = mult === 0;

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>等式的性质 · 平衡天平实验室</span>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
        <div style={{ flex: 1, minWidth: 200, background: '#f8fafc', padding: 10, borderRadius: 10, border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#1e40af', marginBottom: 6 }}>性质 1：两边同加 / 同减</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[-2, -1, 0, 2, 4].map((d) => (
              <button key={d} onClick={() => setDelta(d)} style={{
                padding: '5px 10px', borderRadius: 6, border: delta === d ? '2px solid #2563eb' : '1px solid #cbd5e1',
                background: delta === d ? '#dbeafe' : '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer',
              }}>{d === 0 ? '还原' : d > 0 ? `+${d}` : d}</button>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 200, background: '#f8fafc', padding: 10, borderRadius: 10, border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#b45309', marginBottom: 6 }}>性质 2：两边同乘同一个数</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[1, 2, 3, 0].map((m) => (
              <button key={m} onClick={() => setMult(m)} style={{
                padding: '5px 10px', borderRadius: 6, border: mult === m ? '2px solid #f59e0b' : '1px solid #cbd5e1',
                background: mult === m ? '#fef3c7' : '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer',
              }}>×{m}</button>
            ))}
          </div>
        </div>
      </div>

      <svg viewBox="0 0 460 198" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {/* Fulcrum */}
        <polygon points="230,104 206,154 254,154" fill="#64748b" />
        <rect x={160} y={154} width={140} height={12} rx={4} fill="#334155" />

        {/* Horizontal balanced beam */}
        <line x1={82} y1={104} x2={378} y2={104} stroke="#1e293b" strokeWidth={6} strokeLinecap="round" />

        {/* Left pan */}
        <rect x={46} y={56} width={108} height={42} rx={8} fill="#dbeafe" stroke="#2563eb" strokeWidth={2.5} />
        <text x={100} y={82} textAnchor="middle" fontSize={16} fontWeight={800} fill="#1e40af">左 = {leftVal}</text>

        {/* Right pan */}
        <rect x={306} y={56} width={108} height={42} rx={8} fill="#dcfce7" stroke="#16a34a" strokeWidth={2.5} />
        <text x={360} y={82} textAnchor="middle" fontSize={16} fontWeight={800} fill="#166534">右 = {rightVal}</text>

        {/* Center badge */}
        <rect x={182} y={18} width={96} height={30} rx={15} fill="#ecfdf5" stroke="#10b981" strokeWidth={2} />
        <text x={230} y={38} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#065f46">始终平衡 =</text>

        <text x={230} y={184} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">
          (3 {delta >= 0 ? `+ ${delta}` : `− ${Math.abs(delta)}`}) × {mult} = (3 {delta >= 0 ? `+ ${delta}` : `− ${Math.abs(delta)}`}) × {mult}
        </text>
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: isZero ? '#fef2f2' : '#eff6ff', borderRadius: 10, border: `1.5px solid ${isZero ? '#f87171' : '#bfdbfe'}`, fontSize: 13, color: isZero ? '#991b1b' : '#1e40af', display: 'flex', gap: 8, alignItems: 'center' }}>
        <Scale size={16} style={{ flexShrink: 0 }} />
        <span>
          {isZero
            ? '⚠️ 注意！同乘 0 虽然也相等，但除法时「绝对不能同除以 0」，0 不能作除数！'
            : '等式两边同时做完全相同的加、减、乘或除（除数不为 0），天平永远保持平衡！'}
        </span>
      </div>
    </div>
  );
}
