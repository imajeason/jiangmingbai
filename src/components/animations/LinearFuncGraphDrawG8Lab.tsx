'use client';

import React, { useState } from 'react';

interface Preset {
  label: string;
  k: number;
  b: number;
}

const PRESETS: Preset[] = [
  { label: 'y = 2x - 4', k: 2, b: -4 },
  { label: 'y = -x + 3', k: -1, b: 3 },
  { label: 'y = 0.5x + 2', k: 0.5, b: 2 },
];

export default function LinearFuncGraphDrawG8Lab() {
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [step, setStep] = useState<number>(3);

  const { label, k, b } = PRESETS[presetIdx];
  const xInt = +(-b / k).toFixed(2);
  const area = +(0.5 * Math.abs(xInt) * Math.abs(b)).toFixed(2);

  // Coord system left [20..396, 58..270], center (208, 160), scale 24px/unit
  const ox = 208;
  const oy = 160;
  const sc = 24;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  // Extended line endpoints clipped inside x in [-6, 6]
  const x1 = -5.5;
  const x2 = 5.5;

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
          <clipPath id="linear-draw-clip">
            <rect x="24" y="62" width="368" height="204" rx="8" />
          </clipPath>
        </defs>

        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          两点法画一次函数：{label}（首选与坐标轴的两交点）
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="700" fill="#2563eb">
          {step === 1 && '第 1 步：令 x=0, y=0 算交点'}
          {step === 2 && '第 2 步：在坐标轴描出两点'}
          {step === 3 && `第 3 步：连直线并算面积 S = ${area}`}
        </text>

        {/* Left: Coordinate Plane */}
        <rect x="20" y="58" width="376" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Grid */}
        {[-4, -2, 2, 4].map((n) => (
          <line key={`gx${n}`} x1={toX(n)} y1="64" x2={toX(n)} y2="264" stroke="#f1f5f9" strokeWidth="1" />
        ))}
        {[-4, -2, 2, 4].map((n) => (
          <line key={`gy${n}`} x1="28" y1={toY(n)} x2="388" y2={toY(n)} stroke="#f1f5f9" strokeWidth="1" />
        ))}

        {/* Axes */}
        <line x1="28" y1={oy} x2="388" y2={oy} stroke="#475569" strokeWidth="1.5" />
        <line x1={ox} y1="64" x2={ox} y2="264" stroke="#475569" strokeWidth="1.5" />
        <text x="380" y={oy - 6} fontSize="11" fill="#475569">x</text>
        <text x={ox + 6} y="75" fontSize="11" fill="#475569">y</text>

        <g clipPath="url(#linear-draw-clip)">
          {/* Step 3: Shaded area triangle + full line */}
          {step >= 3 && (
            <>
              <polygon
                points={`${toX(0)},${toY(0)} ${toX(xInt)},${toY(0)} ${toX(0)},${toY(b)}`}
                fill="#fef08a"
                opacity="0.6"
              />
              <line
                x1={toX(x1)}
                y1={toY(k * x1 + b)}
                x2={toX(x2)}
                y2={toY(k * x2 + b)}
                stroke="#2563eb"
                strokeWidth="3"
              />
            </>
          )}

          {/* Step 2+: Two intercept points */}
          {step >= 2 && (
            <>
              <circle cx={toX(0)} cy={toY(b)} r="5.5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
              <text
                x={toX(0) + 10}
                y={toY(b) + (b > 0 ? -6 : 14)}
                fontSize="11.5"
                fontWeight="800"
                fill="#dc2626"
              >
                B(0, {b})
              </text>

              <circle cx={toX(xInt)} cy={toY(0)} r="5.5" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
              <text
                x={toX(xInt) + (xInt > 0 ? 8 : -54)}
                y={toY(0) - 8}
                fontSize="11.5"
                fontWeight="800"
                fill="#15803d"
              >
                A({xInt}, 0)
              </text>
            </>
          )}
        </g>

        {/* Right: Step-by-step calculation card */}
        <rect x="408" y="58" width="236" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="424" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          两点法计算与面积公式
        </text>

        <rect x="422" y="94" width="208" height="48" rx="8" fill="#fef2f2" stroke="#fecaca" />
        <text x="434" y="113" fontSize="12" fontWeight="700" fill="#dc2626">
          ① 令 x = 0（求 y 轴交点）
        </text>
        <text x="434" y="133" fontSize="12.5" fontWeight="800" fill="#0f172a">
          y = {b} ⇒ B(0, {b})
        </text>

        <rect x="422" y="150" width="208" height="48" rx="8" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="434" y="169" fontSize="12" fontWeight="700" fill="#15803d">
          ② 令 y = 0（求 x 轴交点）
        </text>
        <text x="434" y="189" fontSize="12.5" fontWeight="800" fill="#0f172a">
          x = {xInt} ⇒ A({xInt}, 0)
        </text>

        <rect x="422" y="206" width="208" height="52" rx="8" fill={step >= 3 ? '#fefce8' : '#f8fafc'} stroke={step >= 3 ? '#fde047' : '#e2e8f0'} />
        <text x="434" y="226" fontSize="12" fontWeight="700" fill="#a16207">
          ③ 与坐标轴围成 Rt△OAB 面积
        </text>
        <text x="434" y="247" fontSize="13" fontWeight="800" fill="#0f172a">
          S = ½ × |{xInt}| × |{b}| = {area}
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
          {PRESETS.map((p, idx) => (
            <button
              key={p.label}
              onClick={() => setPresetIdx(idx)}
              style={{
                padding: '6px 12px',
                borderRadius: 8,
                border: presetIdx === idx ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: presetIdx === idx ? '#eff6ff' : '#ffffff',
                color: presetIdx === idx ? '#1d4ed8' : '#334155',
                fontWeight: presetIdx === idx ? 700 : 500,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          {[
            [1, '1. 算交点'],
            [2, '2. 描两点'],
            [3, '3. 连线算面积'],
          ].map(([s, text]) => (
            <button
              key={s as number}
              onClick={() => setStep(s as number)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: step === s ? '1.5px solid #16a34a' : '1px solid #cbd5e1',
                background: step === s ? '#f0fdf4' : '#ffffff',
                color: step === s ? '#15803d' : '#475569',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
