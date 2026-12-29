'use client';

import React, { useState } from 'react';

interface SubCase {
  id: string;
  label: string;
  eq1: string;
  eq2: string;
  step1Title: string;
  step1Expr: string;
  step2Before: string;
  step2After: string;
  step3Solve: string;
  step4Back: string;
  answer: string;
}

const CASES: SubCase[] = [
  {
    id: 'c1',
    label: '例1：系数为1（常规）',
    eq1: '① x - y = 3',
    eq2: '② 3x - 8y = 14',
    step1Title: '找系数为 1 的 x，由①变形得③：',
    step1Expr: '③ x = y + 3',
    step2Before: '把③中的 (y + 3) 代入未变形的②：',
    step2After: '3(y + 3) - 8y = 14',
    step3Solve: '去括号：3y + 9 - 8y = 14  ⇒  -5y = 5  ⇒  y = -1',
    step4Back: '把 y = -1 回代③：x = -1 + 3 = 2',
    answer: 'x = 2，y = -1',
  },
  {
    id: 'c2',
    label: '例2：系数为-1',
    eq1: '① 2x - y = 5',
    eq2: '② 3x + 4y = 2',
    step1Title: '找系数为 -1 的 y，由①变形得③：',
    step1Expr: '③ y = 2x - 5',
    step2Before: '把③中的 (2x - 5) 代入②（记住加括号！）：',
    step2After: '3x + 4(2x - 5) = 2',
    step3Solve: '去括号：3x + 8x - 20 = 2  ⇒  11x = 22  ⇒  x = 2',
    step4Back: '把 x = 2 回代③：y = 2×2 - 5 = -1',
    answer: 'x = 2，y = -1',
  },
  {
    id: 'c3',
    label: '例3：整体代入巧算',
    eq1: '① 2x + y = 7',
    eq2: '② 3(2x + y) - 2y = 17',
    step1Title: '观察到两式都有整体 (2x + y)，直接锁定①：',
    step1Expr: '整体模块：2x + y = 7',
    step2Before: '把 (2x + y) 整体替换为 7 代入②：',
    step2After: '3 × 7 - 2y = 17',
    step3Solve: '化简：21 - 2y = 17  ⇒  2y = 4  ⇒  y = 2',
    step4Back: '把 y = 2 回代①：2x + 2 = 7  ⇒  x = 2.5',
    answer: 'x = 2.5，y = 2',
  },
];

const STEP_LABELS = ['原方程组', '1. 变形', '2. 代入消元', '3. 解一元', '4. 回代写解'];

export default function SubstitutionMethodG7Lab() {
  const [caseIdx, setCaseIdx] = useState<number>(0);
  const [step, setStep] = useState<number>(0);

  const cur = CASES[caseIdx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          代入消元四步曲：化“二元”为“一元”
        </text>

        {/* Top original equations */}
        <rect x={44} y={44} width={270} height={66} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={64} y={71} fontSize={14} fontWeight={800} fill="#1e40af">{cur.eq1}</text>
        <text x={64} y={96} fontSize={14} fontWeight={800} fill="#1e40af">{cur.eq2}</text>

        {/* Step 1 box */}
        <rect
          x={346}
          y={44}
          width={270}
          height={66}
          rx={10}
          fill={step >= 1 ? '#fef3c7' : '#f1f5f9'}
          stroke={step >= 1 ? '#f59e0b' : '#cbd5e1'}
          strokeWidth={step === 1 ? 2.5 : 1.2}
        />
        <text x={362} y={68} fontSize={12} fontWeight={700} fill={step >= 1 ? '#92400e' : '#94a3b8'}>
          {step >= 1 ? cur.step1Title : '第 1 步：选系数简单的方程变形'}
        </text>
        <text x={481} y={95} textAnchor="middle" fontSize={16} fontWeight={800} fill={step >= 1 ? '#b45309' : '#94a3b8'}>
          {step >= 1 ? cur.step1Expr : '点击“下一步”开始变形 →'}
        </text>

        {/* Arrow from original to step 1 */}
        <line x1={316} y1={77} x2={342} y2={77} stroke={step >= 1 ? '#f59e0b' : '#cbd5e1'} strokeWidth={2.5} />

        {/* Step 2 box */}
        <rect
          x={44}
          y={128}
          width={572}
          height={64}
          rx={10}
          fill={step >= 2 ? '#fae8ff' : '#f1f5f9'}
          stroke={step >= 2 ? '#c026d3' : '#cbd5e1'}
          strokeWidth={step === 2 ? 2.5 : 1.2}
        />
        <text x={64} y={152} fontSize={12} fontWeight={700} fill={step >= 2 ? '#86198f' : '#94a3b8'}>
          {step >= 2 ? cur.step2Before : '第 2 步：代入另一个方程（二元变一元）'}
        </text>
        <text x={330} y={178} textAnchor="middle" fontSize={16} fontWeight={800} fill={step >= 2 ? '#a21caf' : '#94a3b8'}>
          {step >= 2 ? cur.step2After : '待执行代入消元...'}
        </text>

        {/* Step 3 & Step 4 */}
        <rect
          x={44}
          y={208}
          width={340}
          height={60}
          rx={10}
          fill={step >= 3 ? '#e0f2fe' : '#f1f5f9'}
          stroke={step >= 3 ? '#0284c7' : '#cbd5e1'}
          strokeWidth={step === 3 ? 2.5 : 1.2}
        />
        <text x={60} y={230} fontSize={12} fontWeight={700} fill={step >= 3 ? '#0369a1' : '#94a3b8'}>
          第 3 步：解一元一次方程
        </text>
        <text x={214} y={254} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={step >= 3 ? '#0c4a6e' : '#94a3b8'}>
          {step >= 3 ? cur.step3Solve : '待求解...'}
        </text>

        <rect
          x={400}
          y={208}
          width={216}
          height={60}
          rx={10}
          fill={step >= 4 ? '#dcfce7' : '#f1f5f9'}
          stroke={step >= 4 ? '#16a34a' : '#cbd5e1'}
          strokeWidth={step === 4 ? 2.5 : 1.2}
        />
        <text x={508} y={230} textAnchor="middle" fontSize={12} fontWeight={700} fill={step >= 4 ? '#166534' : '#94a3b8'}>
          {step >= 4 ? cur.step4Back : '第 4 步：回代写解'}
        </text>
        <text x={508} y={254} textAnchor="middle" fontSize={14} fontWeight={800} fill={step >= 4 ? '#15803d' : '#94a3b8'}>
          {step >= 4 ? `解：{ ${cur.answer} }` : '待回代...'}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {CASES.map((c, idx) => (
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
          {STEP_LABELS.map((lbl, idx) => (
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
