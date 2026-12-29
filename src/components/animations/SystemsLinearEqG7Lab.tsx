'use client';

import React, { useState } from 'react';

interface SystemPreset {
  id: string;
  label: string;
  eq1Text: string;
  eq2Text: string;
  check1: (x: number, y: number) => boolean;
  check2: (x: number, y: number) => boolean;
  eval1: (x: number, y: number) => string;
  eval2: (x: number, y: number) => string;
  line1: [number, number, number, number];
  line2: [number, number, number, number];
  sol: { x: number; y: number };
}

const SYSTEMS: SystemPreset[] = [
  {
    id: 'sys1',
    label: 'x+y=6 与 x-y=2',
    eq1Text: '① x + y = 6',
    eq2Text: '② x - y = 2',
    check1: (x, y) => x + y === 6,
    check2: (x, y) => x - y === 2,
    eval1: (x, y) => `${x} + ${y} = ${x + y}`,
    eval2: (x, y) => `${x} - ${y} = ${x - y}`,
    line1: [0, 6, 6, 0],
    line2: [2, 0, 7, 5],
    sol: { x: 4, y: 2 },
  },
  {
    id: 'sys2',
    label: 'x+y=7 与 2x+y=10',
    eq1Text: '① x + y = 7',
    eq2Text: '② 2x + y = 10',
    check1: (x, y) => x + y === 7,
    check2: (x, y) => 2 * x + y === 10,
    eval1: (x, y) => `${x} + ${y} = ${x + y}`,
    eval2: (x, y) => `2×${x} + ${y} = ${2 * x + y}`,
    line1: [0, 7, 7, 0],
    line2: [1.5, 7, 5, 0],
    sol: { x: 3, y: 4 },
  },
  {
    id: 'sys3',
    label: 'x=2 与 x+y=5',
    eq1Text: '① x = 2',
    eq2Text: '② x + y = 5',
    check1: (x) => x === 2,
    check2: (x, y) => x + y === 5,
    eval1: (x) => `x = ${x}`,
    eval2: (x, y) => `${x} + ${y} = ${x + y}`,
    line1: [2, 0, 2, 7],
    line2: [0, 5, 5, 0],
    sol: { x: 2, y: 3 },
  },
];

export default function SystemsLinearEqG7Lab() {
  const [sysIdx, setSysIdx] = useState<number>(0);
  const [px, setPx] = useState<number>(3);
  const [py, setPy] = useState<number>(3);

  const sys = SYSTEMS[sysIdx];
  const ok1 = sys.check1(px, py);
  const ok2 = sys.check2(px, py);
  const bothOk = ok1 && ok2;

  const mapX = (x: number) => 58 + (x / 7) * 320;
  const mapY = (y: number) => 242 - (y / 7) * 196;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          方程组的解 = 两个方程的“公共解” = 两条直线的交点
        </text>

        {/* Axes & Grid */}
        <line x1={58} y1={242} x2={388} y2={242} stroke="#334155" strokeWidth={2} />
        <line x1={58} y1={242} x2={58} y2={38} stroke="#334155" strokeWidth={2} />
        <text x={394} y={246} fontSize={12} fontWeight={700} fill="#334155">x</text>
        <text x={54} y={34} fontSize={12} fontWeight={700} fill="#334155">y</text>

        {Array.from({ length: 8 }, (_, i) => (
          <g key={i}>
            <line x1={mapX(i)} y1={46} x2={mapX(i)} y2={242} stroke="#e2e8f0" strokeWidth={1} />
            <line x1={58} y1={mapY(i)} x2={378} y2={mapY(i)} stroke="#e2e8f0" strokeWidth={1} />
            <text x={mapX(i)} y={258} textAnchor="middle" fontSize={10} fill="#64748b">{i}</text>
            {i > 0 && <text x={46} y={mapY(i) + 4} textAnchor="end" fontSize={10} fill="#64748b">{i}</text>}
          </g>
        ))}

        {/* Two Lines */}
        <line
          x1={mapX(sys.line1[0])}
          y1={mapY(sys.line1[1])}
          x2={mapX(sys.line1[2])}
          y2={mapY(sys.line1[3])}
          stroke="#2563eb"
          strokeWidth={3}
        />
        <line
          x1={mapX(sys.line2[0])}
          y1={mapY(sys.line2[1])}
          x2={mapX(sys.line2[2])}
          y2={mapY(sys.line2[3])}
          stroke="#ea580c"
          strokeWidth={3}
        />

        {/* Target intersection ring */}
        <circle cx={mapX(sys.sol.x)} cy={mapY(sys.sol.y)} r={10} fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="3 2" />

        {/* Test point */}
        <circle
          cx={mapX(px)}
          cy={mapY(py)}
          r={7.5}
          fill={bothOk ? '#10b981' : '#e11d48'}
          stroke="#ffffff"
          strokeWidth={2}
        />
        <text x={mapX(px) + 10} y={mapY(py) - 8} fontSize={12} fontWeight={800} fill={bothOk ? '#059669' : '#be123c'}>
          ({px}, {py})
        </text>

        {/* Right Verification Panel */}
        <rect x={412} y={46} width={226} height={70} rx={10} fill={ok1 ? '#ecfdf5' : '#fff1f2'} stroke={ok1 ? '#6ee7b7' : '#fda4af'} />
        <text x={426} y={70} fontSize={13} fontWeight={800} fill="#1d4ed8">{sys.eq1Text}</text>
        <text x={426} y={96} fontSize={13} fontWeight={700} fill={ok1 ? '#065f46' : '#be123c'}>
          代入：{sys.eval1(px, py)} {ok1 ? '✓ 满足' : '✗ 不满足'}
        </text>

        <rect x={412} y={126} width={226} height={70} rx={10} fill={ok2 ? '#ecfdf5' : '#fff1f2'} stroke={ok2 ? '#6ee7b7' : '#fda4af'} />
        <text x={426} y={150} fontSize={13} fontWeight={800} fill="#c2410c">{sys.eq2Text}</text>
        <text x={426} y={176} fontSize={13} fontWeight={700} fill={ok2 ? '#065f46' : '#be123c'}>
          代入：{sys.eval2(px, py)} {ok2 ? '✓ 满足' : '✗ 不满足'}
        </text>

        <rect x={412} y={206} width={226} height={56} rx={10} fill={bothOk ? '#dcfce7' : '#f1f5f9'} stroke={bothOk ? '#22c55e' : '#cbd5e1'} />
        <text x={525} y={232} textAnchor="middle" fontSize={14} fontWeight={800} fill={bothOk ? '#15803d' : '#475569'}>
          {bothOk ? `🎉 找到公共解：x=${px}, y=${py}` : '调整 x、y 寻找双绿灯交点'}
        </text>
        <text x={525} y={252} textAnchor="middle" fontSize={11} fontWeight={600} fill={bothOk ? '#166534' : '#64748b'}>
          {bothOk ? '两条直线正好交于此点！' : '必须同时满足①和②才是方程组的解'}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {SYSTEMS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setSysIdx(idx);
              setPx(2);
              setPy(2);
            }}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: sysIdx === idx ? '#0284c7' : '#cbd5e1',
              background: sysIdx === idx ? '#0284c7' : '#ffffff',
              color: sysIdx === idx ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {s.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setPx(sys.sol.x);
            setPy(sys.sol.y);
          }}
          style={{
            padding: '5px 10px',
            borderRadius: 8,
            border: '1px solid #10b981',
            background: '#ecfdf5',
            color: '#047857',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          一键定位交点
        </button>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          x={px}
          <input type="range" min={0} max={7} step={1} value={px} onChange={(e) => setPx(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          y={py}
          <input type="range" min={0} max={7} step={1} value={py} onChange={(e) => setPy(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
