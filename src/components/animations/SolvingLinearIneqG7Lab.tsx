'use client';

import React, { useState } from 'react';

interface SolveCase {
  id: string;
  label: string;
  steps: Array<{
    title: string;
    expr: string;
    note: string;
    flipWarn?: boolean;
  }>;
  bound: number;
  dir: 'left' | 'right';
  solid: boolean;
}

const CASES: SolveCase[] = [
  {
    id: 'neg-coeff',
    label: '例1：含括号与负系数翻转',
    steps: [
      { title: '原不等式', expr: '2(1 + x) < 3x + 5', note: '类比一元一次方程，按“去括号 → 移项 → 合并 → 系数化为1”推进' },
      { title: '① 去括号', expr: '2 + 2x < 3x + 5', note: '乘法分配律展开，不等号方向不变' },
      { title: '② 移项', expr: '2x - 3x < 5 - 2', note: '移项要变号（3x 移到左边变 -3x），不等号方向仍不变' },
      { title: '③ 合并同类项', expr: '-x < 3', note: '左边系数为 -1（负数！下一步要小心！）' },
      { title: '④ 系数化为 1（变号！）', expr: 'x > -3', note: '⚠️ 两边同除以 -1（负数），不等号 < 必须翻转为 >！', flipWarn: true },
    ],
    bound: -3,
    dir: 'right',
    solid: false,
  },
  {
    id: 'frac',
    label: '例2：含分母（防漏乘常数项）',
    steps: [
      { title: '原不等式', expr: '(x + 1)/2 ≥ (2x - 1)/3 + 1', note: '分母 2 和 3 的最小公倍数是 6，两边每一项都要乘 6！' },
      { title: '① 去分母（×6）', expr: '3(x + 1) ≥ 2(2x - 1) + 6', note: '⚠️ 常数项 +1 也要乘 6 变成 +6，千万别漏乘！正数乘不翻向' },
      { title: '② 去括号', expr: '3x + 3 ≥ 4x - 2 + 6', note: '分别展开括号并整理右边常数项' },
      { title: '③ 移项并合并', expr: '-x ≥ 1', note: '3x - 4x ≥ 4 - 3 ⇒ -x ≥ 1' },
      { title: '④ 系数化为 1（变号！）', expr: 'x ≤ -1', note: '⚠️ 两边同除以 -1（负数），不等号 ≥ 必须翻转为 ≤！', flipWarn: true },
    ],
    bound: -1,
    dir: 'left',
    solid: true,
  },
];

export default function SolvingLinearIneqG7Lab() {
  const [caseIdx, setCaseIdx] = useState<number>(0);
  const [stepIdx, setStepIdx] = useState<number>(0);

  const cur = CASES[caseIdx];
  const st = cur.steps[stepIdx];
  const mapX = (v: number) => 330 + (v / 5) * 230;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          解一元一次不等式：五步完全类比方程，唯有“最后一步除负数”必翻号！
        </text>

        {/* Step chain */}
        {cur.steps.map((s, idx) => {
          const x = 36 + idx * 120;
          const active = idx === stepIdx;
          const done = idx < stepIdx;
          return (
            <g key={s.title}>
              <rect
                x={x}
                y={42}
                width={108}
                height={30}
                rx={8}
                fill={active ? (s.flipWarn ? '#e11d48' : '#0284c7') : done ? '#bae6fd' : '#e2e8f0'}
              />
              <text
                x={x + 54}
                y={61}
                textAnchor="middle"
                fontSize={11.5}
                fontWeight={800}
                fill={active ? '#ffffff' : done ? '#0369a1' : '#64748b'}
              >
                {s.title.split('（')[0]}
              </text>
            </g>
          );
        })}

        {/* Main equation display */}
        <rect
          x={44}
          y={88}
          width={572}
          height={92}
          rx={12}
          fill={st.flipWarn ? '#fff1f2' : '#ffffff'}
          stroke={st.flipWarn ? '#e11d48' : '#93c5fd'}
          strokeWidth={st.flipWarn ? 2.5 : 1.8}
        />
        <text x={330} y={128} textAnchor="middle" fontSize={22} fontWeight={900} fill={st.flipWarn ? '#be123c' : '#1e3a8a'}>
          {st.expr}
        </text>
        <text x={330} y={162} textAnchor="middle" fontSize={13} fontWeight={700} fill={st.flipWarn ? '#be123c' : '#475569'}>
          {st.note}
        </text>

        {/* Number line preview at bottom */}
        <rect x={44} y={196} width={572} height={74} rx={10} fill="#f1f5f9" stroke="#cbd5e1" />
        <line x1={74} y1={242} x2={586} y2={242} stroke="#334155" strokeWidth={2} />
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((v) => (
          <g key={v}>
            <line x1={mapX(v)} y1={236} x2={mapX(v)} y2={248} stroke="#64748b" strokeWidth={1.5} />
            <text x={mapX(v)} y={263} textAnchor="middle" fontSize={10.5} fill="#475569">{v}</text>
          </g>
        ))}

        {stepIdx === cur.steps.length - 1 ? (
          <g>
            <line x1={mapX(cur.bound)} y1={242} x2={mapX(cur.bound)} y2={216} stroke="#059669" strokeWidth={3} />
            <line
              x1={mapX(cur.bound)}
              y1={216}
              x2={cur.dir === 'right' ? 582 : 78}
              y2={216}
              stroke="#059669"
              strokeWidth={3.5}
            />
            <circle
              cx={mapX(cur.bound)}
              cy={242}
              r={7}
              fill={cur.solid ? '#059669' : '#ffffff'}
              stroke="#059669"
              strokeWidth={2.5}
            />
            <text x={330} y={211} textAnchor="middle" fontSize={12} fontWeight={800} fill="#047857">
              数轴解集：{cur.steps[cur.steps.length - 1].expr}（{cur.solid ? '实心点' : '空心圈'}，向{cur.dir === 'right' ? '右' : '左'}）
            </text>
          </g>
        ) : (
          <text x={330} y={222} textAnchor="middle" fontSize={12} fontWeight={700} fill="#64748b">
            完成最后一步“系数化为 1”后，自动在数轴上绘出解集
          </text>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {CASES.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setCaseIdx(idx);
              setStepIdx(0);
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
          {cur.steps.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setStepIdx(idx)}
              style={{
                padding: '5px 8px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: stepIdx === idx ? '#16a34a' : '#cbd5e1',
                background: stepIdx === idx ? '#16a34a' : '#ffffff',
                color: stepIdx === idx ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {s.title.split('（')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
