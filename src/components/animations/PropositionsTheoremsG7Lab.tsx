'use client';

import React, { useState } from 'react';

interface PropItem {
  raw: string;
  hypothesis: string;
  conclusion: string;
  isTrue: boolean;
  reason: string;
}

const ITEMS: PropItem[] = [
  {
    raw: '对顶角相等',
    hypothesis: '两个角是对顶角',
    conclusion: '这两个角相等',
    isTrue: true,
    reason: '真命题（定理）：可由“同角的补角相等”严格证明。',
  },
  {
    raw: '相等的角是对顶角',
    hypothesis: '两个角相等',
    conclusion: '这两个角是对顶角',
    isTrue: false,
    reason: '假命题！反例：角平分线分出的两个角相等，或等腰三角形两底角相等，但都不是对顶角。',
  },
  {
    raw: '同旁内角互补',
    hypothesis: '两个角是同旁内角',
    conclusion: '这两个角互补',
    isTrue: false,
    reason: '假命题！反例：两条不平行的直线被第三条直线所截，同旁内角之和不等于 180°（漏了“两直线平行”前提！）。',
  },
  {
    raw: '如果 a ∥ b，b ∥ c，那么 a ∥ c',
    hypothesis: 'a ∥ b 且 b ∥ c',
    conclusion: 'a ∥ c',
    isTrue: true,
    reason: '真命题（平行公理的推论）：平行关系具有传递性。',
  },
];

export default function PropositionsTheoremsG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const [guess, setGuess] = useState<'true' | 'false' | null>(null);

  const item = ITEMS[idx];
  const isRight = guess !== null && ((guess === 'true') === item.isTrue);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      {/* 命题选择器 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {ITEMS.map((it, i) => (
          <button
            key={it.raw}
            type="button"
            onClick={() => { setIdx(i); setGuess(null); }}
            style={{
              padding: '6px 12px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
              background: idx === i ? '#1d4ed8' : '#f8fafc', color: idx === i ? '#ffffff' : '#334155',
            }}
          >
            命题 {i + 1}
          </button>
        ))}
      </div>

      {/* 命题拆解舞台 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <div style={{ fontSize: 13, color: '#64748b', fontWeight: 700, marginBottom: 6 }}>原命题：</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', marginBottom: 14 }}>「{item.raw}」</div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <div style={{ flex: '1 1 200px', padding: '10px 12px', borderRadius: 10, background: '#dbeafe', border: '1px solid #93c5fd', color: '#1e3a8a', fontSize: 13.5 }}>
            <strong>题设（如果……）：</strong>
            <div style={{ marginTop: 4, fontWeight: 700 }}>如果 {item.hypothesis}</div>
          </div>
          <div style={{ fontWeight: 900, color: '#64748b', fontSize: 18 }}>→</div>
          <div style={{ flex: '1 1 200px', padding: '10px 12px', borderRadius: 10, background: '#fef3c7', border: '1px solid #fcd34d', color: '#92400e', fontSize: 13.5 }}>
            <strong>结论（那么……）：</strong>
            <div style={{ marginTop: 4, fontWeight: 700 }}>那么 {item.conclusion}</div>
          </div>
        </div>
      </div>

      {/* 紧贴舞台下方的真假判断按钮 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <button
          type="button"
          onClick={() => setGuess('true')}
          style={{
            flex: '1 1 140px', padding: '10px 14px', borderRadius: 10, border: '2px solid #10b981', cursor: 'pointer', fontSize: 14, fontWeight: 800,
            background: guess === 'true' ? '#10b981' : '#ecfdf5', color: guess === 'true' ? '#ffffff' : '#047857',
          }}
        >
          判定为：真命题 ✓
        </button>
        <button
          type="button"
          onClick={() => setGuess('false')}
          style={{
            flex: '1 1 140px', padding: '10px 14px', borderRadius: 10, border: '2px solid #ef4444', cursor: 'pointer', fontSize: 14, fontWeight: 800,
            background: guess === 'false' ? '#ef4444' : '#fef2f2', color: guess === 'false' ? '#ffffff' : '#b91c1c',
          }}
        >
          判定为：假命题 ✗（举反例）
        </button>
      </div>

      <div
        style={{
          padding: '10px 14px', borderRadius: 10, fontSize: 13.5, lineHeight: 1.6,
          background: guess === null ? '#eff6ff' : isRight ? '#ecfdf5' : '#fef2f2',
          color: guess === null ? '#1e3a8a' : isRight ? '#065f46' : '#991b1b',
        }}
      >
        {guess === null
          ? '先把它改写成“如果……那么……”分清题设与结论，再点击上方按钮判断真假！'
          : (isRight ? '✓ 判断正确！' : '✗ 再想想！') + item.reason}
      </div>
    </div>
  );
}
