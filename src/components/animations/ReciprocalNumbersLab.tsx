'use client';

import React, { useState } from 'react';

interface Example {
  label: string;
  a: string;
  b: string;
  note: string;
  valid: boolean;
}

const EXAMPLES: Example[] = [
  { label: '真分数 3/8', a: '3/8', b: '8/3', note: '分子分母交换位置：3/8 × 8/3 = 1', valid: true },
  { label: '假分数 7/5', a: '7/5', b: '5/7', note: '分子分母交换位置：7/5 × 5/7 = 1', valid: true },
  { label: '整数 4', a: '4 (4/1)', b: '1/4', note: '整数看成分母为 1 的分数再颠倒：4 × 1/4 = 1', valid: true },
  { label: '小数 0.25', a: '0.25 (1/4)', b: '4', note: '先化成分数 1/4，再求倒数得 4：0.25 × 4 = 1', valid: true },
  { label: '带分数 1又1/2', a: '1½ (3/2)', b: '2/3', note: '先化成假分数 3/2，再颠倒得 2/3：3/2 × 2/3 = 1', valid: true },
  { label: '特殊数 1', a: '1', b: '1', note: '1 × 1 = 1，所以 1 的倒数是它本身！', valid: true },
  { label: '特殊数 0', a: '0', b: '不存在！', note: '0 乘任何数都得 0，不可能等于 1，所以 0 没有倒数！', valid: false },
];

export default function ReciprocalNumbersLab() {
  const [idx, setIdx] = useState<number>(0);
  const [flip, setFlip] = useState<boolean>(false);
  const ex = EXAMPLES[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {EXAMPLES.map((item, i) => (
          <button
            key={item.label}
            onClick={() => {
              setIdx(i);
              setFlip(false);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: idx === i ? `1.5px solid ${item.valid ? '#2563eb' : '#dc2626'}` : '1px solid #cbd5e1',
              background: idx === i ? (item.valid ? '#2563eb' : '#dc2626') : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 14, padding: 20, border: '1px solid #e2e8f0', display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            minWidth: 110,
            padding: '18px 20px',
            borderRadius: 12,
            background: '#dbeafe',
            border: '2px solid #2563eb',
            color: '#1e3a8a',
            fontSize: 22,
            fontWeight: 800,
            textAlign: 'center',
          }}
        >
          {ex.a}
        </div>

        <div style={{ fontSize: 24, fontWeight: 800, color: '#334155' }}>×</div>

        <div
          style={{
            minWidth: 110,
            padding: '18px 20px',
            borderRadius: 12,
            background: ex.valid ? '#d1fae5' : '#fee2e2',
            border: `2px solid ${ex.valid ? '#059669' : '#dc2626'}`,
            color: ex.valid ? '#065f46' : '#991b1b',
            fontSize: 22,
            fontWeight: 800,
            textAlign: 'center',
            transform: flip ? 'rotate(360deg)' : 'none',
            transition: 'transform 0.45s ease',
          }}
        >
          {ex.b}
        </div>

        <div style={{ fontSize: 24, fontWeight: 800, color: '#334155' }}>=</div>

        <div
          style={{
            minWidth: 72,
            padding: '18px 20px',
            borderRadius: 12,
            background: ex.valid ? '#fef3c7' : '#f1f5f9',
            border: `2px solid ${ex.valid ? '#d97706' : '#94a3b8'}`,
            color: ex.valid ? '#92400e' : '#64748b',
            fontSize: 24,
            fontWeight: 800,
            textAlign: 'center',
          }}
        >
          {ex.valid ? '1' : '✗'}
        </div>
      </div>

      <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'center', background: ex.valid ? '#eff6ff' : '#fef2f2', padding: '10px 14px', borderRadius: 10, color: ex.valid ? '#1e3a8a' : '#991b1b', fontSize: 13.5 }}>
        <span><strong>规律解析：</strong>{ex.note}</span>
        {ex.valid && (
          <button
            onClick={() => setFlip((f) => !f)}
            style={{ padding: '5px 12px', borderRadius: 8, border: 'none', background: '#0f172a', color: '#fff', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}
          >
            再翻转演示一次
          </button>
        )}
      </div>
    </div>
  );
}
