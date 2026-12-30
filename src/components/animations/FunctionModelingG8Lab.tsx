'use client';

import React, { useState } from 'react';

type Scene = 'fuel' | 'taxi';

export default function FunctionModelingG8Lab() {
  const [scene, setScene] = useState<Scene>('fuel');
  const [xVal, setXVal] = useState<number>(2.5);

  // Fuel: Q = 50 - 8x, 0 <= x <= 6.25 (unit: 100 km)
  const fuelQ = +Math.max(0, 50 - 8 * xVal).toFixed(1);
  const fuelPct = fuelQ / 50;
  const fuelColor = fuelPct > 0.4 ? '#16a34a' : fuelPct > 0.15 ? '#eab308' : '#dc2626';

  // Taxi: y = 10 (0 < x <= 3), y = 10 + 2(x - 3) = 2x + 4 (x > 3), x in [0.5, 10]
  const taxiY = xVal <= 3 ? 10 : +(10 + 2 * (xVal - 3)).toFixed(1);

  // Graph coords on right [338..642, 60..270]
  const fX = (x: number) => 378 + (x / 6.5) * 235;
  const fY = (q: number) => 240 - (q / 55) * 145;

  const tX = (x: number) => 378 + (x / 10.5) * 235;
  const tY = (y: number) => 240 - (y / 26) * 145;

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
          {scene === 'fuel'
            ? '油箱余油模型：Q = 50 - 8x  （0 ≤ x ≤ 6.25 百公里）'
            : '出租车计费模型：3km 内 10 元，超出每 km 加 2 元'}
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="700" fill={scene === 'fuel' ? fuelColor : '#2563eb'}>
          {scene === 'fuel' ? `余油 ${fuelQ} L` : `车费 ${taxiY} 元`}
        </text>

        {/* Left: Real-world live visual [20..324, 60..270] */}
        <rect x="20" y="60" width="304" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {scene === 'fuel' ? (
          <>
            <text x="36" y="84" fontSize="12.5" fontWeight="700" fill="#475569">
              油箱液位与行驶里程同步
            </text>

            {/* Fuel Tank */}
            <rect x="46" y="100" width="76" height="122" rx="10" fill="#f1f5f9" stroke="#475569" strokeWidth="2.5" />
            <rect
              x="50"
              y={218 - fuelPct * 114}
              width="68"
              height={Math.max(0, fuelPct * 114)}
              rx="6"
              fill={fuelColor}
              opacity="0.85"
            />
            <text x="84" y="165" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
              {Math.round(fuelPct * 100)}%
            </text>
            <text x="84" y="242" textAnchor="middle" fontSize="12" fontWeight="700" fill={fuelColor}>
              余油 {fuelQ} L
            </text>

            {/* Info & Highway mini-track */}
            <text x="142" y="122" fontSize="13" fontWeight="700" fill="#0f172a">
              已行驶：{(xVal * 100).toFixed(0)} km
            </text>
            <text x="142" y="146" fontSize="12.5" fill="#475569">
              已耗油：{(8 * xVal).toFixed(1)} L
            </text>
            <text x="142" y="170" fontSize="12" fontWeight="700" fill="#1d4ed8">
              解析式：Q = 50 - 8x
            </text>

            {/* Mini highway */}
            <line x1="142" y1="208" x2="306" y2="208" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
            <g transform={`translate(${142 + (xVal / 6.25) * 164}, 202)`}>
              <rect x="-12" y="-10" width="24" height="12" rx="4" fill="#2563eb" />
              <circle cx="-6" cy="4" r="3" fill="#0f172a" />
              <circle cx="6" cy="4" r="3" fill="#0f172a" />
            </g>
            <text x="142" y="230" fontSize="10.5" fill="#64748b">0</text>
            <text x="306" y="230" textAnchor="end" fontSize="10.5" fill="#dc2626">
              625km(油尽)
            </text>
          </>
        ) : (
          <>
            <text x="36" y="84" fontSize="12.5" fontWeight="700" fill="#475569">
              计价器与行驶里程同步
            </text>
            {/* Digital Meter */}
            <rect x="44" y="100" width="256" height="72" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
            <text x="62" y="124" fontSize="11.5" fill="#94a3b8">
              当前阶段：{xVal <= 3 ? '起步价区间（≤ 3km）' : '续程计费（> 3km）'}
            </text>
            <text x="62" y="156" fontSize="22" fontWeight="800" fill="#4ade80">
              ¥ {taxiY.toFixed(1)} 元
            </text>
            <text x="284" y="156" textAnchor="end" fontSize="14" fontWeight="700" fill="#38bdf8">
              {xVal.toFixed(1)} km
            </text>

            {/* Formula box */}
            <text x="44" y="198" fontSize="12.5" fontWeight="700" fill="#1d4ed8">
              {xVal <= 3
                ? '当前公式：y = 10（常数段）'
                : `当前公式：y = 10 + 2(${xVal.toFixed(1)} - 3) = ${taxiY}`}
            </text>

            {/* Road track with 3km marker */}
            <line x1="44" y1="234" x2="300" y2="234" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
            <line x1="44" y1="234" x2={44 + (3 / 10) * 256} y2="234" stroke="#eab308" strokeWidth="4" />
            <circle cx={44 + (3 / 10) * 256} cy="234" r="4.5" fill="#eab308" />
            <text x={44 + (3 / 10) * 256} y="253" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#a16207">
              3km 起步线
            </text>
            <g transform={`translate(${44 + (xVal / 10) * 256}, 228)`}>
              <rect x="-12" y="-10" width="24" height="12" rx="4" fill="#eab308" stroke="#a16207" />
              <circle cx="-6" cy="4" r="3" fill="#0f172a" />
              <circle cx="6" cy="4" r="3" fill="#0f172a" />
            </g>
          </>
        )}

        {/* Right: Synchronized Function Graph */}
        <rect x="338" y="60" width="306" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <line x1="368" y1="240" x2="626" y2="240" stroke="#475569" strokeWidth="1.5" />
        <line x1="378" y1="78" x2="378" y2="248" stroke="#475569" strokeWidth="1.5" />
        <text x="622" y="256" textAnchor="end" fontSize="11" fill="#475569">
          {scene === 'fuel' ? 'x(百km)' : 'x(km)'}
        </text>
        <text x="386" y="88" fontSize="11" fill="#475569">
          {scene === 'fuel' ? 'Q(L)' : 'y(元)'}
        </text>

        {scene === 'fuel' ? (
          <>
            <line x1={fX(0)} y1={fY(50)} x2={fX(6.25)} y2={fY(0)} stroke="#16a34a" strokeWidth="3" />
            <circle cx={fX(0)} cy={fY(50)} r="4" fill="#16a34a" />
            <text x={fX(0) + 8} y={fY(50) + 4} fontSize="11" fontWeight="700" fill="#15803d">(0, 50)</text>
            <circle cx={fX(6.25)} cy={fY(0)} r="4" fill="#dc2626" />
            <text x={fX(6.25) - 6} y={fY(0) - 8} textAnchor="end" fontSize="11" fontWeight="700" fill="#dc2626">
              (6.25, 0)
            </text>
            {/* Moving dot */}
            <line x1={fX(xVal)} y1="240" x2={fX(xVal)} y2={fY(fuelQ)} stroke="#94a3b8" strokeDasharray="3 3" />
            <line x1="378" y1={fY(fuelQ)} x2={fX(xVal)} y2={fY(fuelQ)} stroke="#94a3b8" strokeDasharray="3 3" />
            <circle cx={fX(xVal)} cy={fY(fuelQ)} r="6" fill={fuelColor} stroke="#ffffff" strokeWidth="2" />
            <text x={Math.min(fX(xVal) + 8, 560)} y={Math.max(fY(fuelQ) - 8, 96)} fontSize="11.5" fontWeight="800" fill={fuelColor}>
              ({xVal.toFixed(1)}, {fuelQ})
            </text>
          </>
        ) : (
          <>
            <line x1={tX(0)} y1={tY(10)} x2={tX(3)} y2={tY(10)} stroke="#eab308" strokeWidth="3.5" />
            <line x1={tX(3)} y1={tY(10)} x2={tX(10)} y2={tY(24)} stroke="#2563eb" strokeWidth="3" />
            <circle cx={tX(0)} cy={tY(10)} r="4" fill="#ffffff" stroke="#eab308" strokeWidth="2" />
            <circle cx={tX(3)} cy={tY(10)} r="4" fill="#2563eb" />
            <text x={tX(3) + 6} y={tY(10) + 14} fontSize="11" fontWeight="700" fill="#1d4ed8">拐点(3, 10)</text>
            {/* Moving dot */}
            <line x1={tX(xVal)} y1="240" x2={tX(xVal)} y2={tY(taxiY)} stroke="#94a3b8" strokeDasharray="3 3" />
            <line x1="378" y1={tY(taxiY)} x2={tX(xVal)} y2={tY(taxiY)} stroke="#94a3b8" strokeDasharray="3 3" />
            <circle cx={tX(xVal)} cy={tY(taxiY)} r="6" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
            <text x={Math.min(tX(xVal) + 8, 565)} y={Math.max(tY(taxiY) - 8, 96)} fontSize="11.5" fontWeight="800" fill="#dc2626">
              ({xVal.toFixed(1)}, {taxiY})
            </text>
          </>
        )}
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
              setScene('fuel');
              setXVal(2.5);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: scene === 'fuel' ? '1.5px solid #16a34a' : '1px solid #cbd5e1',
              background: scene === 'fuel' ? '#f0fdf4' : '#ffffff',
              color: scene === 'fuel' ? '#15803d' : '#334155',
              fontWeight: scene === 'fuel' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            油箱余油 Q = 50 - 8x
          </button>
          <button
            onClick={() => {
              setScene('taxi');
              setXVal(5.0);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: scene === 'taxi' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: scene === 'taxi' ? '#eff6ff' : '#ffffff',
              color: scene === 'taxi' ? '#1d4ed8' : '#334155',
              fontWeight: scene === 'taxi' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            出租车分段计费
          </button>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>{scene === 'fuel' ? `行驶 ${xVal.toFixed(2)} 百km` : `里程 ${xVal.toFixed(1)} km`}</span>
          <input
            type="range"
            min={scene === 'fuel' ? 0 : 0.5}
            max={scene === 'fuel' ? 6.25 : 10}
            step={0.25}
            value={xVal}
            onChange={(e) => setXVal(parseFloat(e.target.value))}
            style={{ width: 150 }}
          />
        </label>
      </div>
    </div>
  );
}
