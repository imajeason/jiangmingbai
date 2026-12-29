'use client';

import React, { useState } from 'react';

interface QuizItem {
  id: string;
  given: string;
  options: Array<{ text: string; result: string; ok: boolean }>;
}

const QUIZZES: QuizItem[] = [
  {
    id: 'q1',
    given: '在 △ABC 与 △DEF 中，已知 AB = DE，AC = DF，还需补哪个条件？',
    options: [
      { text: '补 BC = EF', result: '✓ 成立！三边分别相等 → SSS', ok: true },
      { text: '补 ∠A = ∠D', result: '✓ 成立！两边及其夹角相等 → SAS', ok: true },
      { text: '补 ∠B = ∠E', result: '✗ 踩坑！∠B 不是 AB、AC 的夹角，构成禁区 SSA！', ok: false },
    ],
  },
  {
    id: 'q2',
    given: '在 △ABC 与 △DEF 中，已知 ∠A = ∠D，∠B = ∠E，还需补哪个条件？',
    options: [
      { text: '补 AB = DE', result: '✓ 成立！两角及其夹边相等 → ASA', ok: true },
      { text: '补 BC = EF', result: '✓ 成立！两角及其中一角对边相等 → AAS', ok: true },
      { text: '补 ∠C = ∠F', result: '✗ 踩坑！三个角相等构成禁区 AAA，只能相似不全等！', ok: false },
    ],
  },
  {
    id: 'q3',
    given: '在 Rt△ABC 与 Rt△DEF 中（∠C = ∠F = 90°），已知 AC = DF，补哪个条件？',
    options: [
      { text: '补 AB = DE（斜边）', result: '✓ 成立！斜边与一直角边相等 → HL', ok: true },
      { text: '补 BC = EF（另一直角边）', result: '✓ 成立！两条直角边及其夹角 90° 相等 → SAS', ok: true },
      { text: '补 ∠A = ∠D', result: '✓ 成立！两角（∠A 与 90°）夹边 AC → ASA', ok: true },
    ],
  },
];

export default function CongruenceCompG8Lab() {
  const [qIdx, setQIdx] = useState<number>(0);
  const [optIdx, setOptIdx] = useState<number | null>(null);

  const q = QUIZZES[qIdx];
  const chosen = optIdx !== null ? q.options[optIdx] : null;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          全等判定综合决策雷达：五法（SSS / SAS / ASA / AAS / HL）vs 两禁区（SSA / AAA）
        </text>

        {/* Given box */}
        <rect x={44} y={46} width={572} height={58} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.6} />
        <text x={330} y={81} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#1e3a8a">
          题目 {qIdx + 1}/3：{q.given}
        </text>

        {/* Option cards */}
        {q.options.map((op, i) => {
          const x = 44 + i * 196;
          const active = optIdx === i;
          return (
            <g key={op.text}>
              <rect
                x={x}
                y={122}
                width={180}
                height={54}
                rx={10}
                fill={active ? (op.ok ? '#16a34a' : '#e11d48') : '#ffffff'}
                stroke={active ? (op.ok ? '#15803d' : '#be123c') : '#cbd5e1'}
                strokeWidth={active ? 2.5 : 1.4}
              />
              <text x={x + 90} y={154} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={active ? '#ffffff' : '#334155'}>
                {op.text}
              </text>
            </g>
          );
        })}

        {/* Result feedback */}
        <rect
          x={44}
          y={194}
          width={572}
          height={70}
          rx={10}
          fill={chosen === null ? '#f1f5f9' : chosen.ok ? '#dcfce7' : '#fff1f2'}
          stroke={chosen === null ? '#cbd5e1' : chosen.ok ? '#16a34a' : '#e11d48'}
        />
        <text x={330} y={226} textAnchor="middle" fontSize={15} fontWeight={900} fill={chosen === null ? '#64748b' : chosen.ok ? '#15803d' : '#be123c'}>
          {chosen === null ? '点击下方候选条件，测试能否证全等以及对应哪种判定定理！' : chosen.result}
        </text>
        <text x={330} y={252} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">
          总口诀：已知两边找夹角或第三边；已知两角找任一边；直角三角形多一招 HL！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {q.options.map((op, i) => (
          <button
            key={op.text}
            type="button"
            onClick={() => setOptIdx(i)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: optIdx === i ? (op.ok ? '#16a34a' : '#e11d48') : '#cbd5e1',
              background: optIdx === i ? (op.ok ? '#16a34a' : '#e11d48') : '#ffffff',
              color: optIdx === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {op.text}
          </button>
        ))}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          {QUIZZES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setQIdx(i);
                setOptIdx(null);
              }}
              style={{
                padding: '5px 9px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: qIdx === i ? '#0284c7' : '#cbd5e1',
                background: qIdx === i ? '#0284c7' : '#ffffff',
                color: qIdx === i ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              题{i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
