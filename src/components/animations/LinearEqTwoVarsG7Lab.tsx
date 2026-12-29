'use client';

import React, { useState } from 'react';

interface EqPreset {
  id: string;
  label: string;
  a: number;
  b: number;
  c: number;
  maxX: number;
  maxY: number;
}

const EQ_PRESETS: EqPreset[] = [
  { id: 'eq1', label: 'x + 2y = 10', a: 1, b: 2, c: 10, maxX: 11, maxY: 6 },
  { id: 'eq2', label: '2x + 3y = 18', a: 2, b: 3, c: 18, maxX: 10, maxY: 7 },
  { id: 'eq3', label: '3x + y = 11', a: 3, b: 1, c: 11, maxX: 5, maxY: 12 },
];

export default function LinearEqTwoVarsG7Lab() {
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [xVal, setXVal] = useState<number>(2);

  const eq = EQ_PRESETS[presetIdx];
  const yVal = (eq.c - eq.a * xVal) / eq.b;
  const isPosInt = Number.isInteger(xVal) && Number.isInteger(yVal) && xVal > 0 && yVal > 0;

  // All positive integer solutions
  const posIntSols: Array<{ x: number; y: number }> = [];
  for (let x = 1; x * eq.a < eq.c; x++) {
    const rem = eq.c - eq.a * x;
    if (rem > 0 && rem % eq.b === 0) {
      posIntSols.push({ x, y: rem / eq.b });
    }
  }

  // Coordinate mapping inside left SVG region [58..398] x [44..242]
  const mapX = (x: number) => 58 + (x / eq.maxX) * 340;
  const mapY = (y: number) => 242 - (y / eq.maxY) * 198;

  const lineStartX = 0;
  const lineStartY = eq.c / eq.b;
  const lineEndX = eq.c / eq.a;
  const lineEndY = 0;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          二元一次方程 {eq.label}：直线上有无数个解，正整数解有限个
        </text>

        {/* Grid & Axes */}
        <line x1={58} y1={242} x2={408} y2={242} stroke="#334155" strokeWidth={2} />
        <line x1={58} y1={242} x2={58} y2={38} stroke="#334155" strokeWidth={2} />
        <text x={414} y={246} fontSize={12} fontWeight={700} fill="#334155">x</text>
        <text x={54} y={34} fontSize={12} fontWeight={700} fill="#334155">y</text>

        {Array.from({ length: eq.maxX + 1 }, (_, i) => (
          <g key={`gx-${i}`}>
            <line x1={mapX(i)} y1={44} x2={mapX(i)} y2={242} stroke="#e2e8f0" strokeWidth={1} />
            {i % 2 === 0 && (
              <text x={mapX(i)} y={258} textAnchor="middle" fontSize={10} fill="#64748b">{i}</text>
            )}
          </g>
        ))}
        {Array.from({ length: eq.maxY + 1 }, (_, j) => (
          <g key={`gy-${j}`}>
            <line x1={58} y1={mapY(j)} x2={398} y2={mapY(j)} stroke="#e2e8f0" strokeWidth={1} />
            {j % 2 === 0 && j > 0 && (
              <text x={46} y={mapY(j) + 4} textAnchor="end" fontSize={10} fill="#64748b">{j}</text>
            )}
          </g>
        ))}

        {/* Solution line */}
        <line
          x1={mapX(lineStartX)}
          y1={mapY(lineStartY)}
          x2={mapX(lineEndX)}
          y2={mapY(lineEndY)}
          stroke="#2563eb"
          strokeWidth={3}
        />

        {/* Positive integer solutions */}
        {posIntSols.map((pt) => (
          <circle
            key={`${pt.x}-${pt.y}`}
            cx={mapX(pt.x)}
            cy={mapY(pt.y)}
            r={6}
            fill="#10b981"
            stroke="#ffffff"
            strokeWidth={2}
          />
        ))}

        {/* Current moving point */}
        {yVal >= 0 && yVal <= eq.maxY && xVal >= 0 && xVal <= eq.maxX && (
          <g>
            <line x1={mapX(xVal)} y1={mapY(yVal)} x2={mapX(xVal)} y2={242} stroke="#e11d48" strokeDasharray="4 3" strokeWidth={1.5} />
            <line x1={58} y1={mapY(yVal)} x2={mapX(xVal)} y2={mapY(yVal)} stroke="#e11d48" strokeDasharray="4 3" strokeWidth={1.5} />
            <circle cx={mapX(xVal)} cy={mapY(yVal)} r={7.5} fill="#e11d48" stroke="#ffffff" strokeWidth={2} />
          </g>
        )}

        {/* Right info card */}
        <rect x={432} y={48} width={206} height={106} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <text x={535} y={70} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e293b">当前试算解</text>
        <text x={535} y={96} textAnchor="middle" fontSize={15} fontWeight={800} fill="#be123c">
          x = {xVal.toFixed(1).replace(/\.0$/, '')}，y = {yVal.toFixed(2).replace(/\.?0+$/, '')}
        </text>
        <text x={535} y={118} textAnchor="middle" fontSize={12} fontWeight={600} fill="#475569">
          y = ({eq.c} - {eq.a === 1 ? '' : eq.a}x){eq.b === 1 ? '' : ` ÷ ${eq.b}`}
        </text>
        <text x={535} y={140} textAnchor="middle" fontSize={12} fontWeight={700} fill={isPosInt ? '#059669' : '#64748b'}>
          {isPosInt ? '✓ 这是一组正整数解！' : '普通实数解（满足方程）'}
        </text>

        <rect x={432} y={166} width={206} height={96} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={535} y={188} textAnchor="middle" fontSize={13} fontWeight={800} fill="#065f46">
          全部正整数解（共 {posIntSols.length} 组）
        </text>
        {posIntSols.map((pt, idx) => (
          <text key={idx} x={535} y={208 + idx * 17} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">
            ({pt.x}, {pt.y}) → {eq.a}×{pt.x} + {eq.b}×{pt.y} = {eq.c}
          </text>
        ))}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {EQ_PRESETS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setPresetIdx(idx);
              setXVal(1);
            }}
            style={{
              padding: '5px 11px',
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
          拖动 x = {xVal.toFixed(1).replace(/\.0$/, '')}
          <input
            type="range"
            min={0}
            max={Math.floor(eq.c / eq.a)}
            step={0.5}
            value={xVal}
            onChange={(e) => setXVal(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}
