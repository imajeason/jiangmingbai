'use client';

import React, { useState } from 'react';

export default function LinearFuncWordProblemsG8Lab() {
  const [x, setX] = useState<number>(12);

  // Plan A (单次): yA = 30x
  // Plan B (办卡): yB = 120 + 18x
  // Intersection: 30x = 120 + 18x => 12x = 120 => x = 10, y = 300
  const yA = 30 * x;
  const yB = 120 + 18 * x;
  const diff = Math.abs(yA - yB);
  const better = yA < yB ? 'A' : yB < yA ? 'B' : 'EQ';

  // Bar scale on left: max 600元 -> 160px height
  const barH = (val: number) => Math.min(130, (val / 600) * 130);

  // Graph on right [324..642, 58..270]
  // x in [0, 20] -> px in [366, 622]
  // y in [0, 600] -> py in [240, 84]
  const gX = (v: number) => 366 + (v / 20) * 256;
  const gY = (v: number) => 240 - (v / 600) * 156;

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
          方案选择：游泳 {x} 次（A 单次 30x  vs  B 办卡 120 + 18x）
        </text>
        <text
          x="630"
          y="35"
          textAnchor="end"
          fontSize="13.5"
          fontWeight="800"
          fill={better === 'A' ? '#2563eb' : better === 'B' ? '#15803d' : '#ea580c'}
        >
          {better === 'A'
            ? `选 A 方案省 ${diff} 元`
            : better === 'B'
              ? `选 B 办卡省 ${diff} 元`
              : '临界点 x = 10：两方案一样（300元）'}
        </text>

        {/* Left: Live Cost Comparison Bars [20..312, 58..270] */}
        <rect x="20" y="58" width="292" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="36" y="80" fontSize="12.5" fontWeight="700" fill="#475569">
          实付费用柱状对比（游泳 x = {x} 次）
        </text>

        {/* Baseline */}
        <line x1="46" y1="224" x2="286" y2="224" stroke="#94a3b8" strokeWidth="1.5" />

        {/* Bar A */}
        <rect
          x="76"
          y={224 - barH(yA)}
          width="64"
          height={barH(yA)}
          rx="6"
          fill={better === 'A' ? '#2563eb' : '#93c5fd'}
        />
        <text x="108" y={216 - barH(yA)} textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">
          ¥{yA}
        </text>
        <text x="108" y="242" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
          A 单次买票
        </text>
        <text x="108" y="258" textAnchor="middle" fontSize="10.5" fill="#64748b">
          y₁ = 30x
        </text>

        {/* Bar B */}
        <rect
          x="192"
          y={224 - barH(yB)}
          width="64"
          height={barH(yB)}
          rx="6"
          fill={better === 'B' ? '#16a34a' : '#86efac'}
        />
        <text x="224" y={216 - barH(yB)} textAnchor="middle" fontSize="13" fontWeight="800" fill="#15803d">
          ¥{yB}
        </text>
        <text x="224" y="242" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
          B 办卡优惠
        </text>
        <text x="224" y="258" textAnchor="middle" fontSize="10.5" fill="#64748b">
          y₂ = 120 + 18x
        </text>

        {/* Right: Synchronized Intersecting Lines [324..644, 58..270] */}
        <rect x="324" y="58" width="320" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Axes */}
        <line x1="358" y1="240" x2="632" y2="240" stroke="#475569" strokeWidth="1.5" />
        <line x1="366" y1="74" x2="366" y2="248" stroke="#475569" strokeWidth="1.5" />
        <text x="628" y="256" textAnchor="end" fontSize="11" fill="#475569">次数 x</text>
        <text x="372" y="84" fontSize="11" fill="#475569">费用 y(元)</text>

        {/* Plan A line: (0,0) -> (20, 600) */}
        <line x1={gX(0)} y1={gY(0)} x2={gX(20)} y2={gY(600)} stroke="#2563eb" strokeWidth="2.8" />
        {/* Plan B line: (0,120) -> (20, 480) */}
        <line x1={gX(0)} y1={gY(120)} x2={gX(20)} y2={gY(480)} stroke="#16a34a" strokeWidth="2.8" />

        {/* Critical intersection (10, 300) */}
        <line x1={gX(10)} y1="80" x2={gX(10)} y2="240" stroke="#ea580c" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx={gX(10)} cy={gY(300)} r="5" fill="#ea580c" stroke="#ffffff" strokeWidth="1.8" />
        <text x={gX(10) + 6} y={gY(300) + 16} fontSize="11" fontWeight="800" fill="#c2410c">
          临界点(10, 300)
        </text>
        <text x={gX(10)} y="255" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ea580c">
          10
        </text>

        {/* Current x scanline */}
        <line x1={gX(x)} y1="80" x2={gX(x)} y2="240" stroke="#64748b" strokeWidth="1.4" strokeDasharray="3 3" />
        <circle cx={gX(x)} cy={gY(yA)} r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.8" />
        <circle cx={gX(x)} cy={gY(yB)} r="5" fill="#16a34a" stroke="#ffffff" strokeWidth="1.8" />

        {/* Decision labels */}
        <text x={gX(4.8)} y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">
          x &lt; 10 选 A 省钱
        </text>
        <text x={gX(15.2)} y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">
          x &gt; 10 选 B 省钱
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
          {[5, 10, 15, 20].map((v) => (
            <button
              key={v}
              onClick={() => setX(v)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: x === v ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: x === v ? '#eff6ff' : '#ffffff',
                color: v === 10 ? '#c2410c' : '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {v === 10 ? '临界 10 次' : `${v} 次`}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>游泳次数 x = {x} 次</span>
          <input
            type="range"
            min={0}
            max={20}
            step={1}
            value={x}
            onChange={(e) => setX(parseInt(e.target.value, 10))}
            style={{ width: 150 }}
          />
        </label>
      </div>
    </div>
  );
}
