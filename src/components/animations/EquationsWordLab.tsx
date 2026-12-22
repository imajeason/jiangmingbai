'use client';

import React, { useState } from 'react';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface EqProblem {
  title: string;
  desc: string;
  steps: string[];
  answer: string;
}

const PROBLEMS: EqProblem[] = [
  {
    title: '① 地球海陆面积（和倍）',
    desc: '地球表面积 5.1 亿 km²，海洋面积是陆地的 2.4 倍，求陆地面积。',
    steps: [
      '第 1 步（设未知数）：设陆地面积为 x 亿 km²，则海洋为 2.4x 亿 km²。',
      '第 2 步（列方程）：x + 2.4x = 5.1（陆地 + 海洋 = 总面积）',
      '第 3 步（解方程）：3.4x = 5.1 → x = 5.1 ÷ 3.4 = 1.5',
      '第 4 步（检验作答）：1.5 + 1.5 × 2.4 = 5.1 ✓ 答：陆地 1.5 亿 km²。',
    ],
    answer: '1.5 亿 km²',
  },
  {
    title: '② 比几倍多几',
    desc: '足球有 28 个，比排球的 2 倍多 4 个，排球有多少个？',
    steps: [
      '第 1 步（设未知数）：设排球有 x 个。',
      '第 2 步（列方程）：2x + 4 = 28（排球的 2 倍 + 4 = 足球）',
      '第 3 步（解方程）：2x = 24 → x = 12',
      '第 4 步（检验作答）：2 × 12 + 4 = 28 ✓ 答：排球 12 个。',
    ],
    answer: '12 个',
  },
];

export default function EquationsWordLab() {
  const [pi, setPi] = useState(0);
  const [step, setStep] = useState(3);
  const p = PROBLEMS[pi];

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 620, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>列方程解决实际问题 · 四步工坊</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {PROBLEMS.map((pr, i) => (
          <button key={pr.title} onClick={() => { setPi(i); setStep(0); }} style={{
            padding: '6px 12px', borderRadius: 8, border: pi === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: pi === i ? '#dbeafe' : '#fff', color: pi === i ? '#1e40af' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{pr.title}</button>
        ))}
      </div>

      <div style={{ background: '#fef9c3', borderRadius: 8, padding: '8px 12px', fontSize: 13.5, color: '#713f12', marginBottom: 10 }}>
        📖 {p.desc}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} style={{
          padding: '6px 12px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#fff', cursor: step === 0 ? 'default' : 'pointer', opacity: step === 0 ? 0.5 : 1, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600,
        }}><ChevronLeft size={15} /> 上一步</button>
        <button onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={step === 3} style={{
          padding: '6px 12px', borderRadius: 8, border: '1px solid #2563eb', background: '#2563eb', color: '#fff', cursor: step === 3 ? 'default' : 'pointer', opacity: step === 3 ? 0.5 : 1, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600,
        }}>下一步 <ChevronRight size={15} /></button>
      </div>

      <svg viewBox="0 0 460 198" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {p.steps.map((text, i) => {
          const active = i <= step;
          const isCur = i === step;
          const y = 18 + i * 42;
          return (
            <g key={i} opacity={active ? 1 : 0.25}>
              <rect x={20} y={y} width={420} height={34} rx={8} fill={isCur ? '#dbeafe' : '#fff'} stroke={isCur ? '#2563eb' : '#cbd5e1'} strokeWidth={isCur ? 2 : 1.2} />
              <text x={32} y={y + 22} fontSize={12} fontWeight={isCur ? 700 : 600} fill={isCur ? '#1e3a8a' : '#334155'}>{text}</text>
            </g>
          );
        })}
      </svg>

      <div style={{ marginTop: 10, padding: '10px 14px', background: '#ecfdf5', borderRadius: 10, border: '1px solid #a7f3d0', fontSize: 13, color: '#065f46' }}>
        ⚠️ <b>书写红线：</b>解方程时，<b>未知数 x 后面不带单位</b>！算出结果后记得代入原题检验。
      </div>
    </div>
  );
}
