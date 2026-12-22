'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Scenario {
  name: string;
  question: string;
  lowLabel: string;
  low: number;
  exact: number;
  highLabel: string;
  high: number;
  target: number;
  targetLabel: string;
  axisMin: number;
  axisMax: number;
  verdictOk: boolean;
  verdict: string;
  explain: string;
}

const SCENARIOS: Scenario[] = [
  {
    name: '① 春游车票（双估大）',
    question: '49 元/人 × 104 人，带 5500 元够不够？',
    lowLabel: '40×100=4000',
    low: 4000,
    exact: 5096,
    highLabel: '50×110=5500',
    high: 5500,
    target: 5500,
    targetLabel: '预算 5500',
    axisMin: 3500,
    axisMax: 6000,
    verdictOk: true,
    verdict: '✅ 肯定够！双估大上界 5500 ≤ 预算 5500',
    explain: '两个因数同时往大估：49→50、104→110，50×110=5500 都够付，真实花费 5096 一定更少！',
  },
  {
    name: '② 运货测试（需精算）',
    question: '每车 98 箱 × 21 车，运 2000 箱够吗？',
    lowLabel: '90×20=1800',
    low: 1800,
    exact: 2058,
    highLabel: '100×30=3000',
    high: 3000,
    target: 2000,
    targetLabel: '目标 2000',
    axisMin: 1500,
    axisMax: 3200,
    verdictOk: false,
    verdict: '⚠️ 估算区间夹住了目标 → 精算 98×21=2058 > 2000，够！',
    explain: '双估小 1800 < 2000，双估大 3000 > 2000，估算无法单独下结论，这时必须精算确认。',
  },
  {
    name: '③ 礼堂座位（往小估）',
    question: '每排 22 座 × 18 排，来 350 人够坐吗？',
    lowLabel: '20×18=360',
    low: 360,
    exact: 396,
    highLabel: '30×20=600',
    high: 600,
    target: 350,
    targetLabel: '人数 350',
    axisMin: 250,
    axisMax: 650,
    verdictOk: true,
    verdict: '✅ 肯定够坐！往小估 360 ≥ 人数 350',
    explain: '只把 22 往小估成 20，20×18=360 个座位都够坐 350 人，实际 396 个座位更充裕！',
  },
];

export default function EstimationAppsG4Lab() {
  const [idx, setIdx] = useState(0);
  const [showExact, setShowExact] = useState(true);
  const s = SCENARIOS[idx];

  const x0 = 50;
  const x1 = 490;
  const toX = (v: number) => x0 + ((v - s.axisMin) / (s.axisMax - s.axisMin)) * (x1 - x0);

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 640, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>估算决策天平实验室</span>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {SCENARIOS.map((sc, i) => (
          <button key={sc.name} onClick={() => setIdx(i)} style={{
            padding: '6px 12px', borderRadius: 8, border: idx === i ? '2px solid #2563eb' : '1px solid #cbd5e1',
            background: idx === i ? '#dbeafe' : '#fff', color: idx === i ? '#1e40af' : '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{sc.name}</button>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fef9c3', borderRadius: 8, padding: '8px 12px', marginBottom: 10, gap: 8, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: '#713f12' }}>📖 {s.question}</span>
        <label style={{ fontSize: 12, color: '#854d0e', display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
          <input type="checkbox" checked={showExact} onChange={(e) => setShowExact(e.target.checked)} />
          显示精确值
        </label>
      </div>

      <svg viewBox="0 0 540 206" width="100%" style={{ maxHeight: 220, background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
        {/* Interval band */}
        <rect x={toX(s.low)} y={100} width={Math.max(4, toX(s.high) - toX(s.low))} height={18} rx={9} fill="#dbeafe" stroke="#60a5fa" strokeWidth={1.2} />

        {/* Axis line */}
        <line x1={x0} y1={109} x2={x1} y2={109} stroke="#475569" strokeWidth={2.5} />
        <polygon points={`${x1},109 ${x1 - 9},104 ${x1 - 9},114`} fill="#475569" />

        {/* Target line */}
        <line x1={toX(s.target)} y1={34} x2={toX(s.target)} y2={132} stroke="#e11d48" strokeWidth={2.5} strokeDasharray="5 3" />
        <text x={toX(s.target)} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill="#e11d48">{s.targetLabel}</text>

        {/* Low bound */}
        <circle cx={toX(s.low)} cy={109} r={7} fill="#0284c7" />
        <text x={toX(s.low)} y={146} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0369a1">下界</text>
        <text x={toX(s.low)} y={162} textAnchor="middle" fontSize={10.5} fill="#0369a1">{s.lowLabel}</text>

        {/* High bound */}
        <circle cx={toX(s.high)} cy={109} r={7} fill="#f97316" />
        <text x={toX(s.high)} y={64} textAnchor="middle" fontSize={11} fontWeight={700} fill="#c2410c">上界</text>
        <text x={toX(s.high)} y={80} textAnchor="middle" fontSize={10.5} fill="#c2410c">{s.highLabel}</text>

        {/* Exact value */}
        {showExact && (
          <g>
            <circle cx={toX(s.exact)} cy={109} r={7} fill="#7c3aed" stroke="#fff" strokeWidth={1.5} />
            <text x={toX(s.exact)} y={188} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#6d28d9">
              精确值：{s.exact}
            </text>
          </g>
        )}
      </svg>

      <div style={{
        marginTop: 12, padding: '12px 14px', borderRadius: 10,
        background: s.verdictOk ? '#ecfdf5' : '#fffbeb',
        border: `1.5px solid ${s.verdictOk ? '#10b981' : '#f59e0b'}`,
        display: 'flex', gap: 8, alignItems: 'flex-start',
      }}>
        {s.verdictOk ? <CheckCircle2 size={18} color="#059669" style={{ marginTop: 2, flexShrink: 0 }} /> : <AlertTriangle size={18} color="#d97706" style={{ marginTop: 2, flexShrink: 0 }} />}
        <div style={{ fontSize: 13, color: '#1e293b', lineHeight: 1.6 }}>
          <div style={{ fontWeight: 700, color: s.verdictOk ? '#065f46' : '#92400e' }}>{s.verdict}</div>
          <div>{s.explain}</div>
        </div>
      </div>
    </div>
  );
}
