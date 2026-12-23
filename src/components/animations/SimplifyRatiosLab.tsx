'use client';

import React, { useState } from 'react';

interface CaseItem {
  category: string;
  raw: string;
  step1Title: string;
  step1: string;
  step2Title: string;
  step2: string;
  ratioResult: string;
  valueResult: string;
}

const CASES: CaseItem[] = [
  {
    category: '整数比',
    raw: '18 : 24',
    step1Title: '找最大公因数',
    step1: '18 和 24 的最大公因数是 6',
    step2Title: '同时除以 6',
    step2: '(18 ÷ 6) : (24 ÷ 6) = 3 : 4',
    ratioResult: '3 : 4',
    valueResult: '3/4（或 0.75）',
  },
  {
    category: '分数比',
    raw: '2/3 : 4/5',
    step1Title: '同乘分母最小公倍数 15',
    step1: '(2/3 × 15) : (4/5 × 15) = 10 : 12',
    step2Title: '再同除以 2',
    step2: '(10 ÷ 2) : (12 ÷ 2) = 5 : 6',
    ratioResult: '5 : 6',
    valueResult: '5/6',
  },
  {
    category: '小数比',
    raw: '0.75 : 1.5',
    step1Title: '同乘 100 化为整数比',
    step1: '(0.75 × 100) : (1.5 × 100) = 75 : 150',
    step2Title: '同除以 75',
    step2: '(75 ÷ 75) : (150 ÷ 75) = 1 : 2',
    ratioResult: '1 : 2',
    valueResult: '1/2（或 0.5）',
  },
  {
    category: '带单位比',
    raw: '40 cm : 1.2 m',
    step1Title: '先统一单位！',
    step1: '1.2 m = 120 cm → 40 : 120',
    step2Title: '同除以 40',
    step2: '(40 ÷ 40) : (120 ÷ 40) = 1 : 3',
    ratioResult: '1 : 3',
    valueResult: '1/3',
  },
];

export default function SimplifyRatiosLab() {
  const [idx, setIdx] = useState<number>(0);
  const [stage, setStage] = useState<number>(0); // 0 raw, 1 step1, 2 step2
  const item = CASES[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {CASES.map((c, i) => (
          <button
            key={c.category}
            onClick={() => {
              setIdx(i);
              setStage(0);
            }}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: idx === i ? '#2563eb' : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {c.category}（{c.raw}）
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ padding: '12px 16px', borderRadius: 12, background: '#eff6ff', border: '1.5px solid #93c5fd', fontSize: 16, fontWeight: 800, color: '#1e3a8a', textAlign: 'center' }}>
          原比：{item.raw}
        </div>

        <button
          onClick={() => setStage((s) => (s < 1 ? 1 : s))}
          style={{
            padding: '12px 16px',
            borderRadius: 12,
            border: stage >= 1 ? '1.5px solid #f59e0b' : '1.5px dashed #94a3b8',
            background: stage >= 1 ? '#fffbeb' : '#f8fafc',
            color: stage >= 1 ? '#92400e' : '#64748b',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          {stage >= 1 ? `第 1 步（${item.step1Title}）：${item.step1}` : '点击展开第 1 步'}
        </button>

        <button
          onClick={() => setStage(2)}
          style={{
            padding: '12px 16px',
            borderRadius: 12,
            border: stage >= 2 ? '1.5px solid #059669' : '1.5px dashed #94a3b8',
            background: stage >= 2 ? '#ecfdf5' : '#f8fafc',
            color: stage >= 2 ? '#065f46' : '#64748b',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          {stage >= 2 ? `第 2 步（${item.step2Title}）：${item.step2}` : '点击展开第 2 步'}
        </button>
      </div>

      {stage >= 2 && (
        <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
          <div style={{ background: '#dcfce7', borderRadius: 10, padding: 12, textAlign: 'center', color: '#166534' }}>
            <div style={{ fontSize: 12 }}>化简比的结果（是一个比）</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{item.ratioResult}</div>
          </div>
          <div style={{ background: '#f1f5f9', borderRadius: 10, padding: 12, textAlign: 'center', color: '#0f172a' }}>
            <div style={{ fontSize: 12 }}>求比值的结果（是一个数）</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{item.valueResult}</div>
          </div>
        </div>
      )}
    </div>
  );
}
