'use client';

import React, { useState } from 'react';

interface SamplingPlan {
  id: string;
  label: string;
  sampleRate: number; // % who love basketball in sample
  bias: boolean;
  verdict: string;
  explain: string;
}

const TRUE_RATE = 32; // True school-wide basketball preference = 32%

const PLANS: SamplingPlan[] = [
  {
    id: 'random',
    label: '全校学号随机抽 100 人',
    sampleRate: 33,
    bias: false,
    verdict: '✓ 具有代表性（误差仅 1%）',
    explain: '全校每个人被抽中的机会均等，属于简单随机抽样，样本最能反映真实总体！',
  },
  {
    id: 'court',
    label: '在篮球场边随机问 100 人',
    sampleRate: 86,
    bias: true,
    verdict: '✗ 严重高估偏差（+54%）！',
    explain: '出现在篮球场边的人本来就爱打篮球，不爱运动的同学几乎不会出现，样本缺乏代表性！',
  },
  {
    id: 'library',
    label: '在图书馆自习室问 100 人',
    sampleRate: 11,
    bias: true,
    verdict: '✗ 严重低估偏差（-21%）！',
    explain: '自习室人群偏向安静阅读，忽略了大量活跃在操场的同学，地点选择造成便利抽样偏差！',
  },
  {
    id: 'stratified',
    label: '按男女比例各随机抽 50 人',
    sampleRate: 31,
    bias: false,
    verdict: '✓ 代表性极佳（分层随机抽样）',
    explain: '当总体内部不同群体差异较大时，按各层比例分别随机抽样，结果比普通抽样更稳定！',
  },
];

export default function RandomSamplingRepG7Lab() {
  const [planIdx, setPlanIdx] = useState<number>(1);
  const p = PLANS[planIdx];

  const barW = (pct: number) => (pct / 100) * 380;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          抽样偏差实验室：调查“全校学生喜欢篮球的比例”，选对抽样方法才靠谱！
        </text>

        {/* Bars comparison */}
        <rect x={44} y={48} width={572} height={134} rx={12} fill="#ffffff" stroke="#cbd5e1" />

        <text x={60} y={92} fontSize={13.5} fontWeight={800} fill="#1e40af">全校真实比例</text>
        <rect x={176} y={72} width={barW(TRUE_RATE)} height={30} rx={6} fill="#3b82f6" />
        <text x={186 + barW(TRUE_RATE)} y={93} fontSize={14} fontWeight={900} fill="#1d4ed8">{TRUE_RATE}%（上帝视角真值）</text>

        <text x={60} y={146} fontSize={13.5} fontWeight={800} fill={p.bias ? '#be123c' : '#047857'}>当前抽样结果</text>
        <rect x={176} y={126} width={barW(p.sampleRate)} height={30} rx={6} fill={p.bias ? '#f43f5e' : '#10b981'} />
        <text x={186 + barW(p.sampleRate)} y={147} fontSize={14} fontWeight={900} fill={p.bias ? '#be123c' : '#047857'}>{p.sampleRate}%</text>

        {/* True rate vertical guide */}
        <line x1={176 + barW(TRUE_RATE)} y1={60} x2={176 + barW(TRUE_RATE)} y2={168} stroke="#2563eb" strokeDasharray="4 3" strokeWidth={1.8} />

        {/* Verdict bar */}
        <rect
          x={44}
          y={198}
          width={572}
          height={68}
          rx={10}
          fill={p.bias ? '#fff1f2' : '#dcfce7'}
          stroke={p.bias ? '#e11d48' : '#16a34a'}
          strokeWidth={1.6}
        />
        <text x={330} y={224} textAnchor="middle" fontSize={15} fontWeight={900} fill={p.bias ? '#be123c' : '#15803d'}>
          {p.label} —— {p.verdict}
        </text>
        <text x={330} y={250} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">
          {p.explain}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {PLANS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPlanIdx(idx)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: planIdx === idx ? (item.bias ? '#e11d48' : '#16a34a') : '#cbd5e1',
              background: planIdx === idx ? (item.bias ? '#e11d48' : '#16a34a') : '#ffffff',
              color: planIdx === idx ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
