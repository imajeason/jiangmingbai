'use client';

import React, { useState } from 'react';

interface ElimCase {
  id: string;
  label: string;
  eq1: string;
  eq2: string;
  strategy: string;
  scaled1: string;
  scaled2: string;
  opSign: '+' | '-';
  opTip: string;
  eliminated: string;
  solveFirst: string;
  answer: string;
}

const ELIM_CASES: ElimCase[] = [
  {
    id: 'add',
    label: '异号相加（直接消y）',
    eq1: '① 3x + 2y = 12',
    eq2: '② 5x - 2y = 4',
    strategy: 'y 的系数 +2 与 -2 互为相反数 → 直接① + ②',
    scaled1: '① 3x + 2y = 12',
    scaled2: '② 5x - 2y = 4',
    opSign: '+',
    opTip: '① + ②（异号相加，+2y 与 -2y 抵消）',
    eliminated: '8x + 0 = 16',
    solveFirst: 'x = 2，回代①得 3×2 + 2y = 12 ⇒ y = 3',
    answer: 'x = 2，y = 3',
  },
  {
    id: 'sub',
    label: '同号相减（直接消x）',
    eq1: '① 4x + 3y = 17',
    eq2: '② 4x + y = 11',
    strategy: 'x 的系数都是 +4（同号相等）→ 直接① - ②',
    scaled1: '① 4x + 3y = 17',
    scaled2: '② 4x + y = 11',
    opSign: '-',
    opTip: '① - ②（同号相减，4x - 4x = 0）',
    eliminated: '0 + 2y = 6',
    solveFirst: 'y = 3，回代②得 4x + 3 = 11 ⇒ x = 2',
    answer: 'x = 2，y = 3',
  },
  {
    id: 'scale',
    label: '先通乘再消元（LCM）',
    eq1: '① 2x + 3y = 13',
    eq2: '② 3x - 2y = 0',
    strategy: '消 y：3 与 2 的最小公倍数是 6 → ①×2，②×3（常数项别漏乘！）',
    scaled1: '③ 4x + 6y = 26   （①×2）',
    scaled2: '④ 9x - 6y = 0    （②×3）',
    opSign: '+',
    opTip: '③ + ④（+6y 与 -6y 互为相反数，相加消去）',
    eliminated: '13x + 0 = 26',
    solveFirst: 'x = 2，回代②得 3×2 - 2y = 0 ⇒ y = 3',
    answer: 'x = 2，y = 3',
  },
];

const STEPS = ['原方程组', '1. 配平系数', '2. 竖式加减消元', '3. 求解与回代'];

export default function EliminationMethodG7Lab() {
  const [caseIdx, setCaseIdx] = useState<number>(0);
  const [step, setStep] = useState<number>(0);

  const cur = ELIM_CASES[caseIdx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          加减消元法口诀：同号相减、异号相加，系数不等先乘最小公倍数
        </text>

        {/* Left: Original System */}
        <rect x={44} y={46} width={220} height={82} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={154} y={66} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">原方程组</text>
        <text x={62} y={92} fontSize={14} fontWeight={800} fill="#1e3a8a">{cur.eq1}</text>
        <text x={62} y={116} fontSize={14} fontWeight={800} fill="#1e3a8a">{cur.eq2}</text>

        {/* Right: Step 1 Strategy & Scaled equations */}
        <rect
          x={284}
          y={46}
          width={332}
          height={82}
          rx={10}
          fill={step >= 1 ? '#fef3c7' : '#f1f5f9'}
          stroke={step >= 1 ? '#f59e0b' : '#cbd5e1'}
          strokeWidth={step === 1 ? 2.5 : 1.2}
        />
        <text x={300} y={67} fontSize={11.5} fontWeight={700} fill={step >= 1 ? '#92400e' : '#94a3b8'}>
          {step >= 1 ? cur.strategy : '第 1 步：观察系数，决定直接加减还是先同乘'}
        </text>
        <text x={300} y={92} fontSize={14} fontWeight={800} fill={step >= 1 ? '#b45309' : '#94a3b8'}>
          {step >= 1 ? cur.scaled1 : '待配平...'}
        </text>
        <text x={300} y={116} fontSize={14} fontWeight={800} fill={step >= 1 ? '#b45309' : '#94a3b8'}>
          {step >= 1 ? cur.scaled2 : ''}
        </text>

        {/* Bottom Left: Vertical Addition/Subtraction */}
        <rect
          x={44}
          y={144}
          width={310}
          height={120}
          rx={10}
          fill={step >= 2 ? '#fae8ff' : '#f1f5f9'}
          stroke={step >= 2 ? '#c026d3' : '#cbd5e1'}
          strokeWidth={step === 2 ? 2.5 : 1.2}
        />
        <text x={60} y={166} fontSize={12} fontWeight={700} fill={step >= 2 ? '#86198f' : '#94a3b8'}>
          {step >= 2 ? cur.opTip : '第 2 步：对齐同类项竖式消元'}
        </text>
        {step >= 2 ? (
          <>
            <text x={82} y={192} fontSize={14} fontWeight={700} fill="#4a044e">{cur.scaled1.split('（')[0].trim()}</text>
            <text x={60} y={216} fontSize={16} fontWeight={900} fill="#c026d3">{cur.opSign}</text>
            <text x={82} y={216} fontSize={14} fontWeight={700} fill="#4a044e">{cur.scaled2.split('（')[0].trim()}</text>
            <line x1={60} y1={226} x2={334} y2={226} stroke="#a21caf" strokeWidth={2} />
            <text x={198} y={250} textAnchor="middle" fontSize={16} fontWeight={900} fill="#a21caf">{cur.eliminated}</text>
          </>
        ) : (
          <text x={199} y={214} textAnchor="middle" fontSize={13} fontWeight={700} fill="#94a3b8">点击“2. 竖式加减消元”查看</text>
        )}

        {/* Bottom Right: Solve & Back-substitute */}
        <rect
          x={372}
          y={144}
          width={244}
          height={120}
          rx={10}
          fill={step >= 3 ? '#dcfce7' : '#f1f5f9'}
          stroke={step >= 3 ? '#16a34a' : '#cbd5e1'}
          strokeWidth={step === 3 ? 2.5 : 1.2}
        />
        <text x={494} y={168} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={step >= 3 ? '#166534' : '#94a3b8'}>
          第 3 步：求解并回代
        </text>
        {step >= 3 ? (
          <>
            <text x={494} y={200} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">
              {cur.solveFirst.split('，')[0]}
            </text>
            <text x={494} y={222} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">
              {cur.solveFirst.split('，')[1]}
            </text>
            <text x={494} y={250} textAnchor="middle" fontSize={15} fontWeight={900} fill="#15803d">
              解：&#123; {cur.answer} &#125;
            </text>
          </>
        ) : (
          <text x={494} y={214} textAnchor="middle" fontSize={13} fontWeight={700} fill="#94a3b8">待求解...</text>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {ELIM_CASES.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setCaseIdx(idx);
              setStep(0);
            }}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: caseIdx === idx ? '#0284c7' : '#cbd5e1',
              background: caseIdx === idx ? '#0284c7' : '#ffffff',
              color: caseIdx === idx ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {c.label}
          </button>
        ))}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {STEPS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setStep(idx)}
              style={{
                padding: '5px 9px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: step === idx ? '#16a34a' : '#cbd5e1',
                background: step === idx ? '#16a34a' : '#ffffff',
                color: step === idx ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
