'use client';

import React, { useState } from 'react';

type Mode = 'draw' | 'story';

export default function FunctionGraphG8Lab() {
  const [mode, setMode] = useState<Mode>('story');
  const [step, setStep] = useState<number>(3);
  const [tVal, setTVal] = useState<number>(2.0);

  // Story s-t piecewise function:
  // [0, 1.5]: s = 4t (0 -> 6)
  // [1.5, 2.5]: s = 6 (rest)
  // [2.5, 3.5]: s = 6 + 6(t - 2.5) (6 -> 12)
  // [3.5, 5.0]: s = 12 - 8(t - 3.5) (12 -> 0)
  const getStory = (t: number) => {
    if (t <= 1.5) return { s: +(4 * t).toFixed(1), v: 4, phase: '匀速出发（较缓）', color: '#2563eb' };
    if (t <= 2.5) return { s: 6, v: 0, phase: '水平线段 = 静止休息', color: '#eab308' };
    if (t <= 3.5) return { s: +(6 + 6 * (t - 2.5)).toFixed(1), v: 6, phase: '加速前进（更陡！）', color: '#16a34a' };
    return { s: +Math.max(0, 12 - 8 * (t - 3.5)).toFixed(1), v: 8, phase: '向下倾斜 = 折返回家', color: '#dc2626' };
  };

  const info = getStory(tVal);

  // Story graph coords: t in [0, 5] -> x in [75, 435]; s in [0, 12] -> y in [242, 132]
  const sX = (t: number) => 75 + (t / 5) * 360;
  const sY = (s: number) => 242 - (s / 12) * 110;

  // Draw mode: y = 0.5x + 1 on [-2, 4)
  const drawPts = [
    { x: -2, y: 0, hollow: false },
    { x: 0, y: 1, hollow: false },
    { x: 2, y: 2, hollow: false },
    { x: 4, y: 3, hollow: true },
  ];
  const dX = (x: number) => 330 + (x + 2) * 44;
  const dY = (y: number) => 238 - y * 44;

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
          {mode === 'story'
            ? '从 s-t 图象读行程：水平 = 静止，越陡 = 越快，下降 = 折返'
            : '画函数图象三步曲：y = 0.5x + 1（-2 ≤ x < 4）'}
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="700" fill={mode === 'story' ? info.color : '#2563eb'}>
          {mode === 'story' ? `t = ${tVal.toFixed(1)}h，离家 ${info.s} km` : `当前步骤：第 ${step} 步`}
        </text>

        {mode === 'story' ? (
          <>
            {/* Top animated road strip */}
            <rect x="20" y="58" width="620" height="52" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            <text x="34" y="77" fontSize="11.5" fontWeight="700" fill="#475569">
              真实路程同步（家 0km → 书店 6km → 公园 12km）
            </text>
            <line x1="60" y1="95" x2="600" y2="95" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
            {/* Landmarks */}
            <circle cx="60" cy="95" r="5" fill="#475569" />
            <text x="60" y="106" textAnchor="middle" fontSize="10" fill="#475569">家 0</text>
            <circle cx="330" cy="95" r="5" fill="#eab308" />
            <text x="330" y="106" textAnchor="middle" fontSize="10" fill="#a16207">书店 6km</text>
            <circle cx="600" cy="95" r="5" fill="#16a34a" />
            <text x="600" y="106" textAnchor="middle" fontSize="10" fill="#15803d">公园 12km</text>
            {/* Moving traveler */}
            <g transform={`translate(${60 + (info.s / 12) * 540}, 95)`}>
              <circle cx="0" cy="0" r="8" fill={info.color} stroke="#ffffff" strokeWidth="2" />
              <text x="0" y="-12" textAnchor="middle" fontSize="11" fontWeight="800" fill={info.color}>
                小明
              </text>
            </g>

            {/* Bottom Left: s-t Graph */}
            <rect x="20" y="118" width="440" height="154" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            {/* Axes */}
            <line x1="65" y1="242" x2="448" y2="242" stroke="#475569" strokeWidth="1.5" />
            <line x1="75" y1="126" x2="75" y2="250" stroke="#475569" strokeWidth="1.5" />
            <text x="444" y="256" fontSize="11" fill="#475569">t(h)</text>
            <text x="82" y="136" fontSize="11" fill="#475569">s(km)</text>
            {[0, 1, 2, 3, 4, 5].map((t) => (
              <text key={t} x={sX(t)} y="257" textAnchor="middle" fontSize="10.5" fill="#64748b">
                {t}
              </text>
            ))}
            {[6, 12].map((s) => (
              <g key={s}>
                <line x1="75" y1={sY(s)} x2="438" y2={sY(s)} stroke="#e2e8f0" strokeDasharray="3 3" />
                <text x="66" y={sY(s) + 4} textAnchor="end" fontSize="10.5" fill="#64748b">
                  {s}
                </text>
              </g>
            ))}

            {/* 4 Colored Segments */}
            <line x1={sX(0)} y1={sY(0)} x2={sX(1.5)} y2={sY(6)} stroke="#2563eb" strokeWidth="3" />
            <line x1={sX(1.5)} y1={sY(6)} x2={sX(2.5)} y2={sY(6)} stroke="#eab308" strokeWidth="3.5" />
            <line x1={sX(2.5)} y1={sY(6)} x2={sX(3.5)} y2={sY(12)} stroke="#16a34a" strokeWidth="3" />
            <line x1={sX(3.5)} y1={sY(12)} x2={sX(5)} y2={sY(0)} stroke="#dc2626" strokeWidth="3" />

            {/* Moving indicator on graph */}
            <line x1={sX(tVal)} y1="242" x2={sX(tVal)} y2={sY(info.s)} stroke="#94a3b8" strokeDasharray="3 3" />
            <circle cx={sX(tVal)} cy={sY(info.s)} r="6" fill={info.color} stroke="#ffffff" strokeWidth="2" />

            {/* Bottom Right: Status Card */}
            <rect x="472" y="118" width="168" height="154" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            <text x="486" y="142" fontSize="12" fontWeight="700" fill="#64748b">
              当前状态解读
            </text>
            <rect x="484" y="152" width="144" height="28" rx="6" fill="#f8fafc" stroke={info.color} strokeWidth="1.5" />
            <text x="556" y="170" textAnchor="middle" fontSize="12" fontWeight="800" fill={info.color}>
              {info.phase}
            </text>
            <text x="486" y="204" fontSize="13" fontWeight="700" fill="#0f172a">
              时间 t = {tVal.toFixed(1)} 小时
            </text>
            <text x="486" y="228" fontSize="13" fontWeight="700" fill="#0f172a">
              离家 s = {info.s} km
            </text>
            <text x="486" y="252" fontSize="13" fontWeight="700" fill="#1d4ed8">
              速度 v = {info.v} km/h
            </text>
          </>
        ) : (
          <>
            {/* Left: Table */}
            <rect x="20" y="60" width="230" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            <text x="36" y="84" fontSize="13" fontWeight="700" fill="#0f172a">
              第 1 步：列表取值
            </text>
            <rect x="34" y="96" width="202" height="28" rx="6" fill="#eff6ff" />
            <text x="78" y="115" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1d4ed8">x</text>
            <text x="148" y="115" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1d4ed8">y = 0.5x + 1</text>
            <text x="208" y="115" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d4ed8">端点</text>
            {drawPts.map((pt, idx) => (
              <g key={pt.x} transform={`translate(0, ${128 + idx * 32})`}>
                <line x1="34" y1="0" x2="236" y2="0" stroke="#e2e8f0" />
                <text x="78" y="21" textAnchor="middle" fontSize="13" fill="#0f172a">{pt.x}</text>
                <text x="148" y="21" textAnchor="middle" fontSize="13" fill="#0f172a">{pt.y}</text>
                <text x="208" y="21" textAnchor="middle" fontSize="12" fontWeight="700" fill={pt.hollow ? '#dc2626' : '#16a34a'}>
                  {pt.hollow ? '○ 不含' : pt.x === -2 ? '● 含' : '点'}
                </text>
              </g>
            ))}

            {/* Right: Coordinate Grid */}
            <rect x="266" y="60" width="374" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            <line x1="286" y1={dY(0)} x2="622" y2={dY(0)} stroke="#475569" strokeWidth="1.5" />
            <line x1={dX(0)} y1="74" x2={dX(0)} y2="256" stroke="#475569" strokeWidth="1.5" />
            <text x="618" y={dY(0) - 6} fontSize="11" fill="#475569">x</text>
            <text x={dX(0) + 6} y="84" fontSize="11" fill="#475569">y</text>

            {/* Step 3: Line connecting points */}
            {step >= 3 && (
              <line x1={dX(-2)} y1={dY(0)} x2={dX(4)} y2={dY(3)} stroke="#2563eb" strokeWidth="3" />
            )}

            {/* Step 2+: Plotted dots */}
            {step >= 2 &&
              drawPts.map((pt) => (
                <g key={pt.x}>
                  <circle
                    cx={dX(pt.x)}
                    cy={dY(pt.y)}
                    r="5.5"
                    fill={pt.hollow ? '#ffffff' : '#2563eb'}
                    stroke={pt.hollow ? '#dc2626' : '#2563eb'}
                    strokeWidth="2.5"
                  />
                  <text
                    x={dX(pt.x)}
                    y={dY(pt.y) - 10}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={pt.hollow ? '#dc2626' : '#1e293b'}
                  >
                    ({pt.x}, {pt.y})
                  </text>
                </g>
              ))}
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
            onClick={() => setMode('story')}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: mode === 'story' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: mode === 'story' ? '#eff6ff' : '#ffffff',
              color: mode === 'story' ? '#1d4ed8' : '#334155',
              fontWeight: mode === 'story' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            从 s-t 图读信息
          </button>
          <button
            onClick={() => setMode('draw')}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: mode === 'draw' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: mode === 'draw' ? '#eff6ff' : '#ffffff',
              color: mode === 'draw' ? '#1d4ed8' : '#334155',
              fontWeight: mode === 'draw' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            三步画图（含空心点）
          </button>
        </div>

        {mode === 'story' ? (
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
            <span>时间 t = {tVal.toFixed(1)}h</span>
            <input
              type="range"
              min={0}
              max={5}
              step={0.1}
              value={tVal}
              onChange={(e) => setTVal(parseFloat(e.target.value))}
              style={{ width: 150 }}
            />
          </label>
        ) : (
          <div style={{ display: 'flex', gap: 6 }}>
            {[
              [1, '1. 列表'],
              [2, '2. 描点'],
              [3, '3. 连线'],
            ].map(([s, label]) => (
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
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
