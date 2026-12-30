'use client';

import React, { useState } from 'react';

type Dir = 'vertical' | 'horizontal';

export default function LinearFuncTranslationG8Lab() {
  const [dir, setDir] = useState<Dir>('vertical');
  const [shift, setShift] = useState<number>(2);

  // Original line: y = 2x + 1 (k = 2, b0 = 1)
  // Vertical shift m: y = 2x + 1 + m
  // Horizontal shift h (positive = right, negative = left): y = 2(x - h) + 1 = 2x + (1 - 2h)
  const newB = dir === 'vertical' ? 1 + shift : 1 - 2 * shift;

  // Coord box [20..390, 58..270], center (205, 168), scale 24
  const ox = 205;
  const oy = 168;
  const sc = 24;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  // Reference point on original line: A(0, 1)
  const origAx = 0;
  const origAy = 1;
  const movedAx = dir === 'vertical' ? 0 : shift;
  const movedAy = dir === 'vertical' ? 1 + shift : 1;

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
        <defs>
          <clipPath id="linear-trans-clip">
            <rect x="24" y="62" width="362" height="204" rx="8" />
          </clipPath>
        </defs>

        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          原直线 y = 2x + 1 的平移：{dir === 'vertical' ? '上下平移（上加下减 b）' : '左右平移（左加右减 x）'}
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="700" fill="#2563eb">
          平移后：y = 2x {newB === 0 ? '' : newB > 0 ? `+ ${newB}` : `- ${Math.abs(newB)}`}
        </text>

        {/* Left: Coordinate Plane */}
        <rect x="20" y="58" width="370" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        {/* Grid */}
        {[-4, -2, 2, 4].map((n) => (
          <line key={`gx${n}`} x1={toX(n)} y1="64" x2={toX(n)} y2="264" stroke="#f1f5f9" strokeWidth="1" />
        ))}
        {[-2, 2, 4].map((n) => (
          <line key={`gy${n}`} x1="28" y1={toY(n)} x2="382" y2={toY(n)} stroke="#f1f5f9" strokeWidth="1" />
        ))}

        {/* Axes */}
        <line x1="28" y1={oy} x2="382" y2={oy} stroke="#475569" strokeWidth="1.5" />
        <line x1={ox} y1="64" x2={ox} y2="264" stroke="#475569" strokeWidth="1.5" />
        <text x="374" y={oy - 6} fontSize="11" fill="#475569">x</text>
        <text x={ox + 6} y="75" fontSize="11" fill="#475569">y</text>

        <g clipPath="url(#linear-trans-clip)">
          {/* Original dashed line */}
          <line
            x1={toX(-5)}
            y1={toY(2 * -5 + 1)}
            x2={toX(5)}
            y2={toY(2 * 5 + 1)}
            stroke="#94a3b8"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />

          {/* Translated line */}
          <line
            x1={toX(-5)}
            y1={toY(2 * -5 + newB)}
            x2={toX(5)}
            y2={toY(2 * 5 + newB)}
            stroke="#2563eb"
            strokeWidth="3"
          />

          {/* Translation arrow from A(0,1) to A' */}
          {shift !== 0 && (
            <line
              x1={toX(origAx)}
              y1={toY(origAy)}
              x2={toX(movedAx)}
              y2={toY(movedAy)}
              stroke="#ea580c"
              strokeWidth="2.5"
              strokeDasharray="3 2"
            />
          )}

          <circle cx={toX(origAx)} cy={toY(origAy)} r="4.5" fill="#64748b" />
          <text x={toX(origAx) - 44} y={toY(origAy) + 4} fontSize="11" fontWeight="700" fill="#64748b">
            A(0,1)
          </text>

          <circle cx={toX(movedAx)} cy={toY(movedAy)} r="5.5" fill="#ea580c" stroke="#ffffff" strokeWidth="1.8" />
          <text
            x={toX(movedAx) + 8}
            y={toY(movedAy) + 4}
            fontSize="11.5"
            fontWeight="800"
            fill="#ea580c"
          >
            A&apos;({movedAx},{movedAy})
          </text>
        </g>

        {/* Right: Algebra derivation */}
        <rect x="402" y="58" width="242" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="418" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          平移口诀与代数推导
        </text>

        <rect x="416" y="94" width="214" height="50" rx="8" fill="#fff7ed" stroke="#fed7aa" />
        <text x="428" y="114" fontSize="12" fontWeight="700" fill="#c2410c">
          当前动作：
          {shift === 0
            ? '未平移（与原直线重合）'
            : dir === 'vertical'
              ? shift > 0
                ? `向上平移 ${shift} 个单位`
                : `向下平移 ${Math.abs(shift)} 个单位`
              : shift > 0
                ? `向右平移 ${shift} 个单位`
                : `向左平移 ${Math.abs(shift)} 个单位`}
        </text>
        <text x="428" y="134" fontSize="12" fontWeight="800" fill="#0f172a">
          {dir === 'vertical'
            ? `y = 2x + 1 ${shift >= 0 ? `+ ${shift}` : `- ${Math.abs(shift)}`}`
            : `y = 2(x ${shift >= 0 ? `- ${shift}` : `+ ${Math.abs(shift)}`}) + 1`}
        </text>

        <rect x="416" y="152" width="214" height="48" rx="8" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="428" y="172" fontSize="12" fontWeight="700" fill="#1d4ed8">
          化简结果（斜率 k 永远不变！）
        </text>
        <text x="428" y="191" fontSize="14" fontWeight="800" fill="#0f172a">
          y = 2x {newB === 0 ? '' : newB > 0 ? `+ ${newB}` : `- ${Math.abs(newB)}`}
        </text>

        <rect x="416" y="208" width="214" height="50" rx="8" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="428" y="228" fontSize="12" fontWeight="700" fill="#15803d">
          ★ 平行判定铁律
        </text>
        <text x="428" y="247" fontSize="11.5" fill="#334155">
          两直线平行 ⇔ k₁ = k₂ = 2 且 b₁ ≠ b₂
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
              setDir('vertical');
              setShift(2);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: dir === 'vertical' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: dir === 'vertical' ? '#eff6ff' : '#ffffff',
              color: dir === 'vertical' ? '#1d4ed8' : '#334155',
              fontWeight: dir === 'vertical' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            上下平移（上加下减）
          </button>
          <button
            onClick={() => {
              setDir('horizontal');
              setShift(2);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: dir === 'horizontal' ? '1.5px solid #ea580c' : '1px solid #cbd5e1',
              background: dir === 'horizontal' ? '#fff7ed' : '#ffffff',
              color: dir === 'horizontal' ? '#c2410c' : '#334155',
              fontWeight: dir === 'horizontal' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            左右平移（左加右减）
          </button>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>
            {dir === 'vertical'
              ? shift >= 0
                ? `上移 ${shift}`
                : `下移 ${Math.abs(shift)}`
              : shift >= 0
                ? `右移 ${shift}`
                : `左移 ${Math.abs(shift)}`}
          </span>
          <input
            type="range"
            min={-3}
            max={3}
            step={1}
            value={shift}
            onChange={(e) => setShift(parseInt(e.target.value, 10))}
            style={{ width: 140 }}
          />
        </label>
      </div>
    </div>
  );
}
