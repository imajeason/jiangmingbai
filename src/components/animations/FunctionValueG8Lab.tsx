'use client';

import React, { useState } from 'react';

type Mode = 'quad' | 'piecewise';

export default function FunctionValueG8Lab() {
  const [mode, setMode] = useState<Mode>('piecewise');
  const [xVal, setXVal] = useState<number>(2);

  // Quad: y = x^2 - 1 (shows negative squaring parenthesis rule!)
  // Piecewise: y = x + 3 (x < 2), y = 2x - 1 (x >= 2)
  const isLowerBranch = xVal >= 2;
  const yVal =
    mode === 'quad'
      ? +(xVal * xVal - 1).toFixed(2)
      : isLowerBranch
        ? +(2 * xVal - 1).toFixed(2)
        : +(xVal + 3).toFixed(2);

  // Mini coordinate system on right: box x:[410..638], y:[62..268]
  // x in [-3, 5] -> px in [430, 622] (24px per unit)
  // y in [-2, 9] -> py in [248, 83] (15px per unit)
  const toSvgX = (x: number) => 430 + (x + 3) * 24;
  const toSvgY = (y: number) => 248 - (y + 2) * 15;

  // Build quad polyline points
  const quadPts: string[] = [];
  for (let x = -3; x <= 3.1; x += 0.2) {
    const y = x * x - 1;
    if (y <= 9) quadPts.push(`${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`);
  }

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
        {/* Top bar */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          {mode === 'quad'
            ? '代入求值机器：y = x² - 1（负数代入必须加括号！）'
            : '分段函数分流器：先看 x 落在哪一段，再进对应通道算 y'}
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="700" fill="#2563eb">
          当前点：({xVal}, {yVal})
        </text>

        {/* Left: Function Machine [20..394, 60..270] */}
        <rect x="20" y="60" width="374" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Input box */}
        <rect x="34" y="132" width="74" height="58" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
        <text x="71" y="154" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
          输入 x
        </text>
        <text x="71" y="177" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0f172a">
          {xVal}
        </text>

        {mode === 'quad' ? (
          <>
            {/* Straight track into machine */}
            <line x1="108" y1="161" x2="146" y2="161" stroke="#3b82f6" strokeWidth="3" />
            <polygon points="150,161 141,156 141,166" fill="#3b82f6" />

            {/* Machine body */}
            <rect x="150" y="106" width="128" height="110" rx="12" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2.5" />
            <text x="214" y="130" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803d">
              计算规则 y = x² - 1
            </text>
            <text x="214" y="158" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
              {xVal < 0 ? `(${xVal})² - 1` : `${xVal}² - 1`}
            </text>
            <text x="214" y="182" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">
              = {+(xVal * xVal).toFixed(2)} - 1
            </text>
            <text x="214" y="204" textAnchor="middle" fontSize="11" fill={xVal < 0 ? '#dc2626' : '#64748b'}>
              {xVal < 0 ? '⚠ 负数加括号防算错符号' : '每个 x 输出唯一 y'}
            </text>

            {/* Arrow to output */}
            <line x1="278" y1="161" x2="306" y2="161" stroke="#16a34a" strokeWidth="3" />
            <polygon points="310,161 301,156 301,166" fill="#16a34a" />
          </>
        ) : (
          <>
            {/* Railroad switch tracks */}
            <path
              d="M 108 161 C 126 161, 130 112, 152 112"
              fill="none"
              stroke={!isLowerBranch ? '#ea580c' : '#cbd5e1'}
              strokeWidth={!isLowerBranch ? 3.5 : 2}
              strokeDasharray={!isLowerBranch ? '' : '4 4'}
            />
            <path
              d="M 108 161 C 126 161, 130 212, 152 212"
              fill="none"
              stroke={isLowerBranch ? '#2563eb' : '#cbd5e1'}
              strokeWidth={isLowerBranch ? 3.5 : 2}
              strokeDasharray={isLowerBranch ? '' : '4 4'}
            />

            {/* Upper branch box: x < 2 */}
            <rect
              x="152"
              y="78"
              width="126"
              height="68"
              rx="10"
              fill={!isLowerBranch ? '#fff7ed' : '#f8fafc'}
              stroke={!isLowerBranch ? '#ea580c' : '#cbd5e1'}
              strokeWidth={!isLowerBranch ? 2.5 : 1.5}
            />
            <text x="215" y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={!isLowerBranch ? '#c2410c' : '#94a3b8'}>
              若 x &lt; 2  {!isLowerBranch ? '● 命中' : ''}
            </text>
            <text x="215" y="118" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={!isLowerBranch ? '#0f172a' : '#94a3b8'}>
              y = x + 3
            </text>
            <text x="215" y="136" textAnchor="middle" fontSize="11.5" fill={!isLowerBranch ? '#ea580c' : '#94a3b8'}>
              {!isLowerBranch ? `= ${xVal} + 3 = ${yVal}` : '未启用'}
            </text>

            {/* Lower branch box: x >= 2 */}
            <rect
              x="152"
              y="178"
              width="126"
              height="68"
              rx="10"
              fill={isLowerBranch ? '#eff6ff' : '#f8fafc'}
              stroke={isLowerBranch ? '#2563eb' : '#cbd5e1'}
              strokeWidth={isLowerBranch ? 2.5 : 1.5}
            />
            <text x="215" y="198" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isLowerBranch ? '#1d4ed8' : '#94a3b8'}>
              若 x ≥ 2  {isLowerBranch ? '● 命中' : ''}
            </text>
            <text x="215" y="218" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={isLowerBranch ? '#0f172a' : '#94a3b8'}>
              y = 2x - 1
            </text>
            <text x="215" y="236" textAnchor="middle" fontSize="11.5" fill={isLowerBranch ? '#2563eb' : '#94a3b8'}>
              {isLowerBranch ? `= 2×${xVal} - 1 = ${yVal}` : '未启用'}
            </text>

            {/* Merge to output */}
            <path
              d="M 278 112 C 294 112, 296 161, 310 161"
              fill="none"
              stroke={!isLowerBranch ? '#ea580c' : '#cbd5e1'}
              strokeWidth={!isLowerBranch ? 3 : 1.5}
            />
            <path
              d="M 278 212 C 294 212, 296 161, 310 161"
              fill="none"
              stroke={isLowerBranch ? '#2563eb' : '#cbd5e1'}
              strokeWidth={isLowerBranch ? 3 : 1.5}
            />
          </>
        )}

        {/* Output box */}
        <rect x="310" y="132" width="70" height="58" rx="10" fill="#fefce8" stroke="#eab308" strokeWidth="2" />
        <text x="345" y="154" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#a16207">
          函数值 y
        </text>
        <text x="345" y="177" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0f172a">
          {yVal}
        </text>

        {/* Right: Synchronized Coordinate Plane */}
        <rect x="406" y="60" width="238" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        {/* Axes */}
        <line x1="422" y1={toSvgY(0)} x2="634" y2={toSvgY(0)} stroke="#64748b" strokeWidth="1.5" />
        <line x1={toSvgX(0)} y1="72" x2={toSvgX(0)} y2="260" stroke="#64748b" strokeWidth="1.5" />
        <text x="630" y={toSvgY(0) - 5} fontSize="11" fill="#475569">x</text>
        <text x={toSvgX(0) + 6} y="82" fontSize="11" fill="#475569">y</text>

        {mode === 'quad' ? (
          <polyline points={quadPts.join(' ')} fill="none" stroke="#16a34a" strokeWidth="2.5" />
        ) : (
          <>
            {/* Branch 1: x in [-2.5, 2) -> y = x + 3 */}
            <line
              x1={toSvgX(-2.5)}
              y1={toSvgY(0.5)}
              x2={toSvgX(2)}
              y2={toSvgY(5)}
              stroke="#ea580c"
              strokeWidth="2.5"
            />
            <circle cx={toSvgX(2)} cy={toSvgY(5)} r="4.5" fill="#ffffff" stroke="#ea580c" strokeWidth="2" />
            {/* Branch 2: x in [2, 4.5] -> y = 2x - 1 */}
            <line
              x1={toSvgX(2)}
              y1={toSvgY(3)}
              x2={toSvgX(4.5)}
              y2={toSvgY(8)}
              stroke="#2563eb"
              strokeWidth="2.5"
            />
            <circle cx={toSvgX(2)} cy={toSvgY(3)} r="4.5" fill="#2563eb" />
          </>
        )}

        {/* Projections & active point */}
        {yVal <= 9 && yVal >= -2 && (
          <g>
            <line
              x1={toSvgX(xVal)}
              y1={toSvgY(0)}
              x2={toSvgX(xVal)}
              y2={toSvgY(yVal)}
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <line
              x1={toSvgX(0)}
              y1={toSvgY(yVal)}
              x2={toSvgX(xVal)}
              y2={toSvgY(yVal)}
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <circle cx={toSvgX(xVal)} cy={toSvgY(yVal)} r="5.5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
            <text
              x={Math.min(Math.max(toSvgX(xVal) + 8, 424), 580)}
              y={Math.max(toSvgY(yVal) - 8, 86)}
              fontSize="11.5"
              fontWeight="700"
              fill="#dc2626"
            >
              ({xVal}, {yVal})
            </text>
          </g>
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
              setMode('piecewise');
              setXVal(2);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: mode === 'piecewise' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: mode === 'piecewise' ? '#eff6ff' : '#ffffff',
              color: mode === 'piecewise' ? '#1d4ed8' : '#334155',
              fontWeight: mode === 'piecewise' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            分段函数求值
          </button>
          <button
            onClick={() => {
              setMode('quad');
              setXVal(-2);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: mode === 'quad' ? '1.5px solid #16a34a' : '1px solid #cbd5e1',
              background: mode === 'quad' ? '#f0fdf4' : '#ffffff',
              color: mode === 'quad' ? '#15803d' : '#334155',
              fontWeight: mode === 'quad' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            负数代入：y = x² - 1
          </button>
          {[-2, 1, 2, 4].map((v) => (
            <button
              key={v}
              onClick={() => setXVal(v)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: xVal === v ? '1.5px solid #ea580c' : '1px solid #cbd5e1',
                background: xVal === v ? '#fff7ed' : '#ffffff',
                color: xVal === v ? '#c2410c' : '#475569',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              x={v}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>x = {xVal}</span>
          <input
            type="range"
            min={mode === 'quad' ? -3 : -2}
            max={mode === 'quad' ? 3 : 4.5}
            step={0.5}
            value={xVal}
            onChange={(e) => setXVal(parseFloat(e.target.value))}
            style={{ width: 120 }}
          />
        </label>
      </div>
    </div>
  );
}
