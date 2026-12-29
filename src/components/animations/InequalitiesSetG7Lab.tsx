'use client';

import React, { useState } from 'react';

interface IneqPreset {
  id: string;
  label: string;
  phrase: string;
  solSet: string;
  check: (x: number) => boolean;
  evalText: (x: number) => string;
}

const INEQS: IneqPreset[] = [
  {
    id: 'gt2',
    label: 'x > 2',
    phrase: 'x 大于 2（不含 2）',
    solSet: 'x > 2',
    check: (x) => x > 2,
    evalText: (x) => `${x} > 2`,
  },
  {
    id: 'le3',
    label: 'x ≤ 3',
    phrase: 'x 不大于 3 / 至多为 3（含 3）',
    solSet: 'x ≤ 3',
    check: (x) => x <= 3,
    evalText: (x) => `${x} ≤ 3`,
  },
  {
    id: 'lin',
    label: '2x - 1 > 5',
    phrase: '2x 减 1 大于 5（解集即 x > 3）',
    solSet: 'x > 3',
    check: (x) => 2 * x - 1 > 5,
    evalText: (x) => `2×(${x}) - 1 = ${2 * x - 1} > 5`,
  },
  {
    id: 'ge_neg1',
    label: 'x ≥ -1',
    phrase: 'x 不小于 -1 / 至少为 -1（含 -1）',
    solSet: 'x ≥ -1',
    check: (x) => x >= -1,
    evalText: (x) => `${x} ≥ -1`,
  },
];

const SAMPLE_PTS = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];

export default function InequalitiesSetG7Lab() {
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [testX, setTestX] = useState<number>(2);

  const cur = INEQS[presetIdx];
  const pass = cur.check(testX);

  const mapX = (v: number) => 70 + ((v + 4) / 10) * 520;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          不等式的“解”（单个点）vs“解集”（所有解组成的无限集合）
        </text>

        {/* Top meaning card */}
        <rect x={44} y={44} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={72} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1e40af">
          当前不等式：{cur.label} —— {cur.phrase}
        </text>

        {/* Number line with integer sample probes */}
        <line x1={52} y1={148} x2={608} y2={148} stroke="#334155" strokeWidth={2.5} />
        <polygon points="608,143 618,148 608,153" fill="#334155" />

        {SAMPLE_PTS.map((v) => {
          const x = mapX(v);
          const ok = cur.check(v);
          return (
            <g key={v}>
              <line x1={x} y1={141} x2={x} y2={155} stroke="#475569" strokeWidth={1.8} />
              <text x={x} y={175} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">{v}</text>
              <circle
                cx={x}
                cy={124}
                r={5.5}
                fill={ok ? '#10b981' : '#e2e8f0'}
                stroke={ok ? '#047857' : '#94a3b8'}
                strokeWidth={1.5}
              />
            </g>
          );
        })}

        {/* Active probe indicator */}
        <circle
          cx={mapX(testX)}
          cy={148}
          r={9}
          fill={pass ? '#16a34a' : '#e11d48'}
          stroke="#ffffff"
          strokeWidth={2.5}
        />
        <text x={mapX(testX)} y={110} textAnchor="middle" fontSize={12.5} fontWeight={900} fill={pass ? '#15803d' : '#be123c'}>
          试探 x={testX}
        </text>

        {/* Result & distinction panel */}
        <rect x={44} y={196} width={572} height={68} rx={10} fill={pass ? '#dcfce7' : '#fff1f2'} stroke={pass ? '#22c55e' : '#fda4af'} />
        <text x={330} y={222} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={pass ? '#15803d' : '#be123c'}>
          代入验证：{cur.evalText(testX)} —— {pass ? '成立！x=' + testX + ' 是不等式的一个解 ✓' : '不成立！x=' + testX + ' 不是不等式的解 ✗'}
        </text>
        <text x={330} y={248} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">
          注意：除了绿点整数，还有无数个小数/分数也成立，它们全部合在一起叫解集：{cur.solSet}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {INEQS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPresetIdx(idx)}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: presetIdx === idx ? '#0284c7' : '#cbd5e1',
              background: presetIdx === idx ? '#0284c7' : '#ffffff',
              color: presetIdx === idx ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}

        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          试探数值 x = {testX}
          <input type="range" min={-4} max={6} step={0.5} value={testX} onChange={(e) => setTestX(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
