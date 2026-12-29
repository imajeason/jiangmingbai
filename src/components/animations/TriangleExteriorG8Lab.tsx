'use client';

import React, { useState } from 'react';

export default function TriangleExteriorG8Lab() {
  const [angleA, setAngleA] = useState<number>(50);
  const [angleB, setAngleB] = useState<number>(60);
  const angleC = 180 - angleA - angleB;
  const extC = angleA + angleB; // = 180 - angleC

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          三角形的外角定理：∠ACD = ∠A + ∠B（等于不相邻两内角之和！）
        </text>

        {/* Triangle ABC + extended ray CD */}
        <polygon points="186,66 94,202 280,202" fill="rgba(59, 130, 246, 0.12)" stroke="#1e293b" strokeWidth={2.5} />
        <line x1={280} y1={202} x2={376} y2={202} stroke="#e11d48" strokeWidth={3} />

        {/* Exterior angle arc at C */}
        <path d="M 314 202 A 34 34 0 0 0 262 173" fill="rgba(225, 29, 72, 0.18)" stroke="#e11d48" strokeWidth={2.5} />

        <text x={186} y={56} textAnchor="middle" fontSize={13} fontWeight={900} fill="#2563eb">A</text>
        <text x={186} y={96} textAnchor="middle" fontSize={13} fontWeight={900} fill="#2563eb">{angleA}°</text>

        <text x={82} y={214} fontSize={13} fontWeight={900} fill="#16a34a">B</text>
        <text x={126} y={194} fontSize={13} fontWeight={900} fill="#16a34a">{angleB}°</text>

        <text x={280} y={220} textAnchor="middle" fontSize={13} fontWeight={900} fill="#475569">C</text>
        <text x={252} y={194} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#64748b">{angleC}°</text>

        <text x={382} y={206} fontSize={13} fontWeight={900} fill="#be123c">D</text>
        <text x={324} y={176} textAnchor="middle" fontSize={14} fontWeight={900} fill="#be123c">外角 {extC}°</text>

        {/* Right deduction box */}
        <rect x={402} y={48} width={226} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={515} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">外角两大推论</text>

        <rect x={416} y={90} width={198} height={58} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={515} y={113} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#be123c">① 等于不相邻两内角和</text>
        <text x={515} y={136} textAnchor="middle" fontSize={14} fontWeight={900} fill="#e11d48">
          {extC}° = {angleA}° + {angleB}°
        </text>

        <rect x={416} y={158} width={198} height={58} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={515} y={180} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">② 大于任一不相邻内角</text>
        <text x={515} y={202} textAnchor="middle" fontSize={13} fontWeight={800} fill="#047857">
          {extC}° &gt; {angleA}° 且 {extC}° &gt; {angleB}°
        </text>

        <rect x={36} y={240} width={588} height={34} rx={8} fill="#fefce8" stroke="#fde047" />
        <text x={330} y={262} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#854d0e">
          原因秒懂：∠ACD 与 ∠ACB 互补（180°），∠A+∠B 也与 ∠ACB 互补（180°）⇒ 它们相等！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#2563eb' }}>
          ∠A = {angleA}°
          <input
            type="range"
            min={20}
            max={120}
            step={5}
            value={angleA}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v + angleB <= 155) setAngleA(v);
            }}
          />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#16a34a' }}>
          ∠B = {angleB}°
          <input
            type="range"
            min={20}
            max={120}
            step={5}
            value={angleB}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v + angleA <= 155) setAngleB(v);
            }}
          />
        </label>
      </div>
    </div>
  );
}
