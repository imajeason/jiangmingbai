'use client';

import React, { useState } from 'react';

type Mode = 'param' | 'special';

export default function LinearFunctionConceptG8Lab() {
  const [mode, setMode] = useState<Mode>('param');
  const [m, setM] = useState<number>(-2);
  const [b, setB] = useState<number>(0);

  // Mode 1: y = (m - 2) * x^(|m| - 1) + 3
  const coeff = m - 2;
  const exp = Math.abs(m) - 1;
  const expOk = exp === 1;
  const coeffOk = coeff !== 0;
  const isValidLinear = expOk && coeffOk;

  // Mini coordinate plot on right [376..642, 58..270], origin at (509, 174), scale=22
  const ox = 509;
  const oy = 174;
  const sc = 22;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  const curvePts: string[] = [];
  if (mode === 'param') {
    for (let x = -4.5; x <= 4.5; x += 0.2) {
      let y = 3;
      if (exp >= 0) y = coeff * Math.pow(x, exp) + 3;
      else if (Math.abs(x) > 0.25) y = coeff / x + 3;
      else continue;
      if (y >= -3.8 && y <= 4.6) {
        curvePts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
      }
    }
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
          {mode === 'param'
            ? '含参陷阱检验：y = (m - 2)x^(|m|-1) + 3 何时是一次函数？'
            : '正比例函数与一次函数的关系：y = 1.5x + b'}
        </text>
        <text
          x="630"
          y="35"
          textAnchor="end"
          fontSize="13"
          fontWeight="700"
          fill={mode === 'param' ? (isValidLinear ? '#15803d' : '#dc2626') : b === 0 ? '#15803d' : '#2563eb'}
        >
          {mode === 'param'
            ? isValidLinear
              ? '✓ 通过：是一次函数'
              : '✗ 淘汰：不是一次函数'
            : b === 0
              ? '★ 特殊情形：正比例函数'
              : '一般一次函数（不过原点）'}
        </text>

        {/* Left panel [20..364, 58..270] */}
        <rect x="20" y="58" width="344" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {mode === 'param' ? (
          <>
            <text x="36" y="84" fontSize="12.5" fontWeight="700" fill="#475569">
              当前参数 m = {m}，代入后解析式为：
            </text>
            <rect x="34" y="94" width="316" height="40" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="192" y="119" textAnchor="middle" fontSize="15.5" fontWeight="800" fill="#0f172a">
              {coeff === 0
                ? 'y = 0·x¹ + 3 = 3（常数函数）'
                : exp === 1
                  ? `y = ${coeff}x + 3`
                  : exp === 0
                    ? `y = ${coeff}·x⁰ + 3 = ${coeff + 3}（常数）`
                    : exp === -1
                      ? `y = ${coeff}/x + 3（分式！）`
                      : `y = ${coeff}x^${exp} + 3（${exp}次函数）`}
            </text>

            {/* Two gate checks */}
            <rect
              x="34"
              y="146"
              width="316"
              height="48"
              rx="8"
              fill={expOk ? '#f0fdf4' : '#fef2f2'}
              stroke={expOk ? '#86efac' : '#fca5a5'}
            />
            <text x="48" y="166" fontSize="12.5" fontWeight="700" fill={expOk ? '#15803d' : '#dc2626'}>
              {expOk ? '✓' : '✗'} 铁律 1：自变量次数 |m| - 1 必须等于 1
            </text>
            <text x="48" y="185" fontSize="11.5" fill="#475569">
              当前 |{m}| - 1 = {exp} {expOk ? '（满足！m = ±2）' : '（不等于 1，直接淘汰）'}
            </text>

            <rect
              x="34"
              y="204"
              width="316"
              height="50"
              rx="8"
              fill={coeffOk ? '#f0fdf4' : '#fef2f2'}
              stroke={coeffOk ? '#86efac' : '#fca5a5'}
            />
            <text x="48" y="224" fontSize="12.5" fontWeight="700" fill={coeffOk ? '#15803d' : '#dc2626'}>
              {coeffOk ? '✓' : '✗'} 铁律 2：一次项系数 k = m - 2 不能为 0
            </text>
            <text x="48" y="244" fontSize="11.5" fill="#475569">
              当前 m - 2 = {coeff} {coeffOk ? '≠ 0（满足！）' : '= 0（m = 2 是高频陷阱，必须舍去！）'}
            </text>
          </>
        ) : (
          <>
            <text x="36" y="84" fontSize="13" fontWeight="800" fill="#0f172a">
              包含关系：正比例函数 ⊂ 一次函数
            </text>
            {/* Venn nested box */}
            <rect x="38" y="98" width="308" height="106" rx="12" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
            <text x="54" y="120" fontSize="12.5" fontWeight="700" fill="#1d4ed8">
              一次函数：y = kx + b（k ≠ 0）
            </text>
            <rect
              x="72"
              y="132"
              width="240"
              height="58"
              rx="10"
              fill={b === 0 ? '#dcfce7' : '#ffffff'}
              stroke={b === 0 ? '#16a34a' : '#94a3b8'}
              strokeWidth={b === 0 ? 2.5 : 1.5}
            />
            <text x="192" y="156" textAnchor="middle" fontSize="13" fontWeight="800" fill={b === 0 ? '#15803d' : '#475569'}>
              正比例函数：y = kx（b = 0）
            </text>
            <text x="192" y="176" textAnchor="middle" fontSize="11.5" fill="#64748b">
              {b === 0 ? '★ 当前 b = 0，正落在这个核心圈里！' : `当前 b = ${b} ≠ 0，在外圈`}
            </text>

            <text x="38" y="228" fontSize="12.5" fontWeight="700" fill="#0f172a">
              当前函数：y = 1.5x {b === 0 ? '' : b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`}
            </text>
            <text x="38" y="250" fontSize="12" fill="#475569">
              拖动滑块把 b 调回 0，观察直线正好穿过原点 (0, 0)！
            </text>
          </>
        )}

        {/* Right: Synchronized Graph [376..642, 58..270] */}
        <rect x="376" y="58" width="268" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <line x1="390" y1={oy} x2="632" y2={oy} stroke="#64748b" strokeWidth="1.4" />
        <line x1={ox} y1="70" x2={ox} y2="262" stroke="#64748b" strokeWidth="1.4" />
        <text x="626" y={oy - 6} fontSize="11" fill="#475569">x</text>
        <text x={ox + 6} y="80" fontSize="11" fill="#475569">y</text>

        {mode === 'param' ? (
          <>
            {exp >= 0 && (
              <polyline
                points={curvePts.join(' ')}
                fill="none"
                stroke={isValidLinear ? '#16a34a' : '#dc2626'}
                strokeWidth="2.8"
              />
            )}
            {exp === -1 && (
              <text x={ox} y="138" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#dc2626">
                x 在分母，不是整式！
              </text>
            )}
            <circle cx={ox} cy={toY(3)} r="4" fill="#2563eb" />
            <text x={ox + 8} y={toY(3) - 4} fontSize="11" fontWeight="700" fill="#2563eb">(0, 3)</text>
          </>
        ) : (
          <>
            {/* Reference origin dashed line */}
            <line x1={toX(-3)} y1={toY(-4.5)} x2={toX(3)} y2={toY(4.5)} stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="4 4" />
            {/* Actual line y = 1.5x + b */}
            <line
              x1={toX(-4)}
              y1={toY(1.5 * -4 + b)}
              x2={toX(4)}
              y2={toY(1.5 * 4 + b)}
              stroke={b === 0 ? '#16a34a' : '#2563eb'}
              strokeWidth="3"
            />
            <circle cx={ox} cy={oy} r="4" fill="#0f172a" />
            <circle cx={ox} cy={toY(b)} r="5" fill={b === 0 ? '#16a34a' : '#dc2626'} stroke="#ffffff" strokeWidth="1.8" />
            <text x={ox + 8} y={toY(b) + 4} fontSize="11.5" fontWeight="700" fill={b === 0 ? '#15803d' : '#dc2626'}>
              (0, {b})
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
            onClick={() => setMode('param')}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: mode === 'param' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: mode === 'param' ? '#eff6ff' : '#ffffff',
              color: mode === 'param' ? '#1d4ed8' : '#334155',
              fontWeight: mode === 'param' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            含参陷阱：m = ±2
          </button>
          <button
            onClick={() => setMode('special')}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: mode === 'special' ? '1.5px solid #16a34a' : '1px solid #cbd5e1',
              background: mode === 'special' ? '#f0fdf4' : '#ffffff',
              color: mode === 'special' ? '#15803d' : '#334155',
              fontWeight: mode === 'special' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            正比例 ⊂ 一次函数
          </button>
        </div>

        {mode === 'param' ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: '#475569' }}>选 m：</span>
            {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
              <button
                key={v}
                onClick={() => setM(v)}
                style={{
                  padding: '4px 9px',
                  borderRadius: 6,
                  border: m === v ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                  background: m === v ? '#eff6ff' : '#ffffff',
                  color: v === -2 ? '#15803d' : v === 2 ? '#dc2626' : '#334155',
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                {v}
              </button>
            ))}
          </div>
        ) : (
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
            <span>调节常数项 b = {b}</span>
            <input
              type="range"
              min={-3}
              max={3}
              step={1}
              value={b}
              onChange={(e) => setB(parseInt(e.target.value, 10))}
              style={{ width: 140 }}
            />
          </label>
        )}
      </div>
    </div>
  );
}
