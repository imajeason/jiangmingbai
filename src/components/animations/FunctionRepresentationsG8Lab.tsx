'use client';

import React, { useState } from 'react';

type Scenario = 'perimeter' | 'water';

export default function FunctionRepresentationsG8Lab() {
  const [scenario, setScenario] = useState<Scenario>('perimeter');
  const [xVal, setXVal] = useState<number>(3);

  // perimeter: y = 4x (x in 1..5)
  // water: y = 60 - 10x (x in 1..5)
  const calcY = (x: number) => (scenario === 'perimeter' ? 4 * x : 60 - 10 * x);
  const yVal = calcY(xVal);
  const rows = [1, 2, 3, 4, 5];

  // Right panel graph coords: box x:[436..642], y:[60..242]
  const gX = (x: number) => 464 + (x / 5.5) * 155;
  const gY = (y: number) => (scenario === 'perimeter' ? 222 - (y / 22) * 130 : 222 - (y / 65) * 130);

  return (
    <div style={{ width: '100%' }}>
      <svg
        viewBox="0 0 660 285"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
          borderRadius: 12,
          border: '1px solid #e2e8f0',
        }}
      >
        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          {scenario === 'perimeter'
            ? '同一函数，三种表示联动：正方形边长 x 与周长 y'
            : '同一函数，三种表示联动：60L 水箱每分钟放水 10L'}
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="700" fill="#2563eb">
          联动点：({xVal}, {yVal})
        </text>

        {/* Panel 1: Formula */}
        <rect x="18" y="58" width="194" height="186" rx="10" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.5" />
        <rect x="18" y="58" width="194" height="28" rx="10" fill="#eff6ff" />
        <text x="115" y="77" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1d4ed8">
          ① 解析式法（准确全面）
        </text>
        <text x="115" y="114" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0f172a">
          {scenario === 'perimeter' ? 'y = 4x' : 'y = 60 - 10x'}
        </text>
        <rect x="32" y="130" width="166" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="115" y="149" textAnchor="middle" fontSize="12" fill="#475569">
          代入 x = {xVal}：
        </text>
        <text x="115" y="167" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#2563eb">
          {scenario === 'perimeter' ? `y = 4 × ${xVal} = ${yVal}` : `y = 60 - 10×${xVal} = ${yVal}`}
        </text>
        <text x="115" y="202" textAnchor="middle" fontSize="11.5" fill="#15803d" fontWeight="600">
          ✓ 优点：任意值都能精确算
        </text>
        <text x="115" y="222" textAnchor="middle" fontSize="11.5" fill="#dc2626">
          ✗ 缺点：变化趋势不够直观
        </text>

        {/* Panel 2: Table */}
        <rect x="224" y="58" width="198" height="186" rx="10" fill="#ffffff" stroke="#16a34a" strokeWidth="1.5" />
        <rect x="224" y="58" width="198" height="28" rx="10" fill="#f0fdf4" />
        <text x="323" y="77" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#15803d">
          ② 列表法（直接查表）
        </text>
        <text x="278" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">x</text>
        <text x="368" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">y</text>
        {rows.map((r, i) => {
          const active = Math.abs(r - xVal) < 0.01;
          const ry = 108 + i * 20;
          return (
            <g key={r}>
              <rect
                x="236"
                y={ry}
                width="174"
                height="18"
                rx="4"
                fill={active ? '#fef08a' : i % 2 === 0 ? '#f8fafc' : '#ffffff'}
              />
              <text x="278" y={ry + 13} textAnchor="middle" fontSize="12" fontWeight={active ? 800 : 500} fill="#0f172a">
                {r}
              </text>
              <text x="368" y={ry + 13} textAnchor="middle" fontSize="12" fontWeight={active ? 800 : 500} fill={active ? '#b45309' : '#0f172a'}>
                {calcY(r)}
              </text>
            </g>
          );
        })}
        <text x="323" y="226" textAnchor="middle" fontSize="11" fill="#64748b">
          ✓ 不用算直接查 ｜ ✗ 只能列有限个
        </text>

        {/* Panel 3: Graph */}
        <rect x="434" y="58" width="210" height="186" rx="10" fill="#ffffff" stroke="#ea580c" strokeWidth="1.5" />
        <rect x="434" y="58" width="210" height="28" rx="10" fill="#fff7ed" />
        <text x="539" y="77" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#c2410c">
          ③ 图象法（趋势一眼看清）
        </text>
        {/* Axes */}
        <line x1="456" y1="222" x2="628" y2="222" stroke="#64748b" strokeWidth="1.4" />
        <line x1="464" y1="94" x2="464" y2="228" stroke="#64748b" strokeWidth="1.4" />
        <line
          x1={gX(0)}
          y1={gY(calcY(0))}
          x2={gX(5)}
          y2={gY(calcY(5))}
          stroke="#ea580c"
          strokeWidth="2.5"
        />
        {/* Dashed projections */}
        <line x1={gX(xVal)} y1="222" x2={gX(xVal)} y2={gY(yVal)} stroke="#94a3b8" strokeDasharray="3 3" />
        <line x1="464" y1={gY(yVal)} x2={gX(xVal)} y2={gY(yVal)} stroke="#94a3b8" strokeDasharray="3 3" />
        <circle cx={gX(xVal)} cy={gY(yVal)} r="5.5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
        <text x={Math.min(gX(xVal) + 8, 592)} y={Math.max(gY(yVal) - 6, 106)} fontSize="11" fontWeight="700" fill="#dc2626">
          ({xVal},{yVal})
        </text>

        {/* Bottom summary bar */}
        <rect x="18" y="252" width="626" height="24" rx="6" fill="#eff6ff" />
        <text x="331" y="268" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">
          三者本质是同一个对应关系：解析式最准、列表最直接、图象最直观，考试常考三者互译！
        </text>
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 12,
          padding: '10px 14px',
          background: '#f8fafc',
          borderRadius: 10,
          border: '1px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button
            onClick={() => {
              setScenario('perimeter');
              setXVal(3);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: scenario === 'perimeter' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: scenario === 'perimeter' ? '#eff6ff' : '#ffffff',
              color: scenario === 'perimeter' ? '#1d4ed8' : '#334155',
              fontWeight: scenario === 'perimeter' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            正方形周长 y = 4x
          </button>
          <button
            onClick={() => {
              setScenario('water');
              setXVal(3);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: scenario === 'water' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: scenario === 'water' ? '#eff6ff' : '#ffffff',
              color: scenario === 'water' ? '#1d4ed8' : '#334155',
              fontWeight: scenario === 'water' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            水箱放水 y = 60 - 10x
          </button>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>同步切换 x = {xVal}</span>
          <input
            type="range"
            min={1}
            max={5}
            step={1}
            value={xVal}
            onChange={(e) => setXVal(parseInt(e.target.value, 10))}
            style={{ width: 130 }}
          />
        </label>
      </div>
    </div>
  );
}
