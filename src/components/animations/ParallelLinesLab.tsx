'use client';

import React, { useState } from 'react';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const STEPS = [
  { title: '① 一放', desc: '把三角尺的一条直角边紧贴已知直线 l（蓝色），对齐不要歪。' },
  { title: '② 二靠', desc: '用直尺（灰色）紧靠三角尺的另一条直角边，左手按稳直尺不动！' },
  { title: '③ 三移', desc: '保持直尺纹丝不动，把三角尺沿直尺向上平移，直到直角边经过点 P。' },
  { title: '④ 四画', desc: '沿三角尺这条直角边画直线 m（红色），两条平行线间距离处处相等！' },
];

export default function ParallelLinesLab() {
  const [step, setStep] = useState(3);
  const shiftY = step >= 2 ? 78 : 0; // 三角尺上移距离

  const lineLY = 196;
  const lineMY = lineLY - 78; // 118

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>推三角尺画平行线 · 四步演示台</span>
      </div>

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        {STEPS.map((st, i) => (
          <button key={st.title} onClick={() => setStep(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: step === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: step === i ? '#dbeafe' : '#fff', color: step === i ? '#1e40af' : '#334155', fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>{st.title}</button>
        ))}
        <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} style={{
          padding: '6px 10px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#fff', cursor: step === 0 ? 'default' : 'pointer', opacity: step === 0 ? 0.5 : 1, display: 'inline-flex', alignItems: 'center',
        }}><ChevronLeft size={16} /></button>
        <button onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={step === 3} style={{
          padding: '6px 10px', borderRadius: 8, border: '1px solid #2563eb', background: '#2563eb', color: '#fff', cursor: step === 3 ? 'default' : 'pointer', opacity: step === 3 ? 0.5 : 1, display: 'inline-flex', alignItems: 'center',
        }}><ChevronRight size={16} /></button>
      </div>

      <svg viewBox="0 0 460 250" width="100%" style={{ maxHeight: 265, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {/* 已知直线 l */}
        <line x1={30} y1={lineLY} x2={430} y2={lineLY} stroke="#2563eb" strokeWidth={3} />
        <text x={436} y={lineLY + 5} fontSize={14} fontWeight={700} fill="#2563eb">l</text>

        {/* 点 P */}
        <circle cx={335} cy={lineMY} r={5} fill="#dc2626" />
        <text x={335} y={lineMY - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill="#dc2626">点 P</text>

        {/* 直尺（步骤 >= 1 出现并固定） */}
        {step >= 1 && (
          <g>
            <rect x={118} y={32} width={28} height={198} rx={4} fill="#e2e8f0" stroke="#64748b" strokeWidth={2} />
            {[50, 75, 100, 125, 150, 175, 200].map((y) => (
              <line key={y} x1={134} y1={y} x2={146} y2={y} stroke="#475569" strokeWidth={1.5} />
            ))}
            <text x={112} y={135} textAnchor="end" fontSize={11} fontWeight={700} fill="#475569">按稳直尺</text>
          </g>
        )}

        {/* 平移箭头（步骤 >= 2） */}
        {step >= 2 && (
          <g>
            <line x1={154} y1={lineLY - 10} x2={154} y2={lineMY + 10} stroke="#f59e0b" strokeWidth={2.5} strokeDasharray="4 3" />
            <polygon points={`154,${lineMY + 6} 149,${lineMY + 16} 159,${lineMY + 16}`} fill="#f59e0b" />
            <text x={162} y={(lineLY + lineMY) / 2 + 4} fontSize={11} fontWeight={700} fill="#b45309">上移</text>
          </g>
        )}

        {/* 三角尺（平移前/后） */}
        <g transform={`translate(0, ${-shiftY})`} style={{ transition: 'transform 0.5s ease' }}>
          <polygon points={`146,${lineLY} 266,${lineLY} 146,${lineLY - 84}`} fill="rgba(56,189,248,0.28)" stroke="#0284c7" strokeWidth={2} strokeLinejoin="round" />
          <polygon points={`162,${lineLY - 14} 214,${lineLY - 14} 162,${lineLY - 50}`} fill="#f8fafc" stroke="#0284c7" strokeWidth={1} />
          <rect x={146} y={lineLY - 12} width={12} height={12} fill="none" stroke="#0284c7" strokeWidth={1.5} />
        </g>

        {/* 画出的平行线 m（步骤 === 3） */}
        {step === 3 && (
          <g>
            <line x1={146} y1={lineMY} x2={410} y2={lineMY} stroke="#dc2626" strokeWidth={3} />
            <text x={418} y={lineMY + 5} fontSize={14} fontWeight={700} fill="#dc2626">m</text>
            {/* 平行线间距相等标识 */}
            {[290, 380].map((dx) => (
              <g key={dx}>
                <line x1={dx} y1={lineMY} x2={dx} y2={lineLY} stroke="#16a34a" strokeWidth={1.8} strokeDasharray="4 3" />
                <text x={dx + 6} y={(lineMY + lineLY) / 2 + 4} fontSize={11} fontWeight={700} fill="#15803d">d 相等</text>
              </g>
            ))}
          </g>
        )}
      </svg>

      <div style={{ marginTop: 12, padding: '10px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', fontSize: 13.5, color: '#1e3a8a', lineHeight: 1.6 }}>
        <b>{STEPS[step].title}：</b>{STEPS[step].desc}
      </div>
    </div>
  );
}
