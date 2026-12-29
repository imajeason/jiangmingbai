'use client';

import React, { useState } from 'react';

interface CheckCase {
  id: string;
  expr: string;
  isValid: boolean;
  verdict: string;
  reason: string;
}

const CASES: CheckCase[] = [
  {
    id: 'ok1',
    expr: 'x² - 4 = (x + 2)(x - 2)',
    isValid: true,
    verdict: '✓ 是规范的因式分解！',
    reason: '左边是多项式，右边是几个整式的【积】，且已经分解到不能再分解。',
  },
  {
    id: 'err-plus',
    expr: 'x² + 2x + 1 = x(x + 2) + 1',
    isValid: false,
    verdict: '✗ 不是因式分解！（末尾留了“+1”）',
    reason: '整体结果仍然是“和”的形式而不是“积”的形式！正确应为 (x + 1)²。',
  },
  {
    id: 'err-mul',
    expr: '(x + 1)(x - 1) = x² - 1',
    isValid: false,
    verdict: '✗ 方向反了！（这是整式乘法）',
    reason: '这是把“积”展开成“和差”，属于整式乘法；因式分解必须是“和差 → 积”。',
  },
  {
    id: 'err-frac',
    expr: 'x² - 1 = x(x - 1/x)',
    isValid: false,
    verdict: '✗ 不是因式分解！（出现分式 1/x）',
    reason: '因式分解的每个因式都必须是【整式】，分母不能出现未知数！',
  },
  {
    id: 'err-half',
    expr: 'x⁴ - 1 = (x² + 1)(x² - 1)',
    isValid: false,
    verdict: '✗ 分解不彻底！（x² - 1 还能继续分）',
    reason: '必须分解到不能再分解为止：正确应为 (x² + 1)(x + 1)(x - 1)。',
  },
];

export default function FactoringConceptG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          因式分解“安检仪”：一查对象是多项式，二查结果是整式积，三查分解要彻底！
        </text>

        {/* Big equation display */}
        <rect x={44} y={48} width={572} height={74} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.8} />
        <text x={330} y={92} textAnchor="middle" fontSize={22} fontWeight={900} fill="#1e3a8a">
          {c.expr}
        </text>

        {/* Verdict */}
        <rect
          x={44}
          y={138}
          width={572}
          height={124}
          rx={12}
          fill={c.isValid ? '#dcfce7' : '#fff1f2'}
          stroke={c.isValid ? '#16a34a' : '#e11d48'}
          strokeWidth={2}
        />
        <text x={330} y={176} textAnchor="middle" fontSize={18} fontWeight={900} fill={c.isValid ? '#15803d' : '#be123c'}>
          {c.verdict}
        </text>
        <text x={330} y={214} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#334155">
          {c.reason}
        </text>
        <text x={330} y={246} textAnchor="middle" fontSize={12} fontWeight={800} fill="#475569">
          顺口溜：整式乘法“积化和差”，因式分解“和差化积”——两者互为逆过程！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {CASES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: idx === i ? (item.isValid ? '#16a34a' : '#e11d48') : '#cbd5e1',
              background: idx === i ? (item.isValid ? '#16a34a' : '#e11d48') : '#ffffff',
              color: idx === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            式子{i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
