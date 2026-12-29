'use client';

import React, { useState } from 'react';

interface ThreeVarCase {
  id: string;
  label: string;
  eqs: [string, string, string];
  step1Desc: string;
  twoVarEqs: [string, string];
  step2Desc: string;
  oneVarRes: string;
  finalRes: string;
}

const CASES: ThreeVarCase[] = [
  {
    id: 'normal',
    label: '例1：常规逐级消元（锁定消z）',
    eqs: ['① x + y + z = 12', '② x + 2y + 5z = 22', '③ x = 4y'],
    step1Desc: '把③ x=4y 同时代入①和②，把三元降为 (y, z) 二元！',
    twoVarEqs: ['④ 5y + z = 12', '⑤ 6y + 5z = 22'],
    step2Desc: '④×5 - ⑤ 消去 z：25y - 6y = 60 - 22 ⇒ 19y = 38',
    oneVarRes: 'y = 2',
    finalRes: 'x = 8，y = 2，z = 2',
  },
  {
    id: 'cyclic',
    label: '例2：轮换对称巧解（三式相加）',
    eqs: ['① x + y = 5', '② y + z = 7', '③ z + x = 6'],
    step1Desc: '观察系数全对称！①+②+③ 得 2(x+y+z)=18 ⇒ ④ x+y+z=9',
    twoVarEqs: ['④ x + y + z = 9', '分别减去 ①、②、③ 一步出三值！'],
    step2Desc: '④-① 得 z=4；④-② 得 x=2；④-③ 得 y=3',
    oneVarRes: '三未知数同步秒出',
    finalRes: 'x = 2，y = 3，z = 4',
  },
];

const STAGES = ['0. 三元原式', '1. 降为二元', '2. 降为一元', '3. 回代全解'];

export default function ThreeVarSystemsG7Lab() {
  const [caseIdx, setCaseIdx] = useState<number>(0);
  const [stage, setStage] = useState<number>(0);

  const cur = CASES[caseIdx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          三元一次方程组核心思想：漏斗式“逐级消元”（3元 → 2元 → 1元）
        </text>

        {/* Funnel 3 -> 2 -> 1 */}
        {/* Box 1: 3 vars */}
        <rect x={30} y={48} width={186} height={116} rx={10} fill="#eff6ff" stroke="#2563eb" strokeWidth={stage === 0 ? 2.5 : 1.3} />
        <text x={123} y={68} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1d4ed8">三元一次方程组</text>
        {cur.eqs.map((e, i) => (
          <text key={i} x={44} y={96 + i * 24} fontSize={13} fontWeight={800} fill="#1e3a8a">{e}</text>
        ))}

        {/* Arrow 1 */}
        <line x1={218} y1={106} x2={244} y2={106} stroke={stage >= 1 ? '#f59e0b' : '#cbd5e1'} strokeWidth={3} />

        {/* Box 2: 2 vars */}
        <rect
          x={248}
          y={58}
          width={196}
          height={96}
          rx={10}
          fill={stage >= 1 ? '#fef3c7' : '#f1f5f9'}
          stroke={stage >= 1 ? '#f59e0b' : '#cbd5e1'}
          strokeWidth={stage === 1 ? 2.5 : 1.3}
        />
        <text x={346} y={78} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={stage >= 1 ? '#b45309' : '#94a3b8'}>
          消去同一元 → 二元
        </text>
        {stage >= 1 ? (
          cur.twoVarEqs.map((e, i) => (
            <text key={i} x={346} y={108 + i * 24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#92400e">{e}</text>
          ))
        ) : (
          <text x={346} y={114} textAnchor="middle" fontSize={12} fill="#94a3b8">点击“1. 降为二元”</text>
        )}

        {/* Arrow 2 */}
        <line x1={446} y1={106} x2={472} y2={106} stroke={stage >= 2 ? '#c026d3' : '#cbd5e1'} strokeWidth={3} />

        {/* Box 3: 1 var */}
        <rect
          x={476}
          y={68}
          width={154}
          height={76}
          rx={10}
          fill={stage >= 2 ? '#fae8ff' : '#f1f5f9'}
          stroke={stage >= 2 ? '#c026d3' : '#cbd5e1'}
          strokeWidth={stage === 2 ? 2.5 : 1.3}
        />
        <text x={553} y={90} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={stage >= 2 ? '#86198f' : '#94a3b8'}>
          再消一元 → 一元
        </text>
        <text x={553} y={122} textAnchor="middle" fontSize={14} fontWeight={900} fill={stage >= 2 ? '#a21caf' : '#94a3b8'}>
          {stage >= 2 ? cur.oneVarRes : '待求解...'}
        </text>

        {/* Explanation & Final result bar */}
        <rect
          x={30}
          y={184}
          width={600}
          height={82}
          rx={10}
          fill={stage === 3 ? '#dcfce7' : '#ffffff'}
          stroke={stage === 3 ? '#16a34a' : '#cbd5e1'}
          strokeWidth={stage === 3 ? 2 : 1.2}
        />
        <text x={330} y={212} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={stage === 3 ? '#15803d' : '#1e293b'}>
          {stage === 0 && '原则：前后两次消元必须消去“同一个未知数”，才能成功降为二元！'}
          {stage === 1 && cur.step1Desc}
          {stage === 2 && cur.step2Desc}
          {stage === 3 && `🎉 回代写全解：${cur.finalRes}`}
        </text>
        <text x={330} y={244} textAnchor="middle" fontSize={12} fontWeight={600} fill={stage === 3 ? '#166534' : '#64748b'}>
          {stage === 3
            ? '记得把 3 个值同时代回原方程①②③口算检验！'
            : '点击下方步骤按钮逐步体验“三元 → 二元 → 一元”降维过程'}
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
              setStage(0);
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
          {STAGES.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setStage(idx)}
              style={{
                padding: '5px 9px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: stage === idx ? '#16a34a' : '#cbd5e1',
                background: stage === idx ? '#16a34a' : '#ffffff',
                color: stage === idx ? '#ffffff' : '#334155',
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
