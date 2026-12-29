'use client';

import React, { useState } from 'react';

const STEPS = [
  { title: '0. 原图形', desc: '给定直线 l 左侧的 △ABC（其中顶点 C 恰好落在对称轴 l 上）。' },
  { title: '1. 找关键点', desc: '多边形的形状由顶点决定，锁定三个关键顶点：A、B、C。' },
  { title: '2. 找对称点', desc: '过 A、B 向 l 作垂线并延长等距得 A′、B′；C 在对称轴上，对称点 C′ 就是 C 本身！' },
  { title: '3. 顺次连线', desc: '顺次连接 A′—B′—C′，即得 △ABC 关于直线 l 的轴对称图形 △A′B′C′！' },
];

export default function DrawAxialSymG8Lab() {
  const [step, setStep] = useState<number>(3);

  // Grid centered at x=330, cell=36px
  const axisX = 330;
  const A = [axisX - 144, 86]; // 4 units left
  const B = [axisX - 72, 194]; // 2 units left
  const C = [axisX, 140]; // on axis!
  const A2 = [axisX + 144, 86];
  const B2 = [axisX + 72, 194];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          画轴对称图形三步曲：找关键点 → 作对称点（垂线等距）→ 顺次连线！
        </text>

        {/* Subtle grid */}
        {Array.from({ length: 15 }, (_, i) => (
          <line key={`gx-${i}`} x1={78 + i * 36} y1={46} x2={78 + i * 36} y2={220} stroke="#e2e8f0" strokeWidth={1} />
        ))}
        {Array.from({ length: 6 }, (_, j) => (
          <line key={`gy-${j}`} x1={78} y1={50 + j * 36} x2={582} y2={50 + j * 36} stroke="#e2e8f0" strokeWidth={1} />
        ))}

        {/* Symmetry axis l */}
        <line x1={axisX} y1={42} x2={axisX} y2={224} stroke="#e11d48" strokeWidth={3} strokeDasharray="7 4" />
        <text x={axisX + 8} y={56} fontSize={12} fontWeight={900} fill="#be123c">对称轴 l</text>

        {/* Original triangle */}
        <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill="rgba(37,99,235,0.18)" stroke="#2563eb" strokeWidth={2.5} />

        {/* Step 1+: highlight key vertices */}
        {step >= 1 && (
          <g>
            <circle cx={A[0]} cy={A[1]} r={6} fill="#2563eb" />
            <circle cx={B[0]} cy={B[1]} r={6} fill="#2563eb" />
            <circle cx={C[0]} cy={C[1]} r={6} fill="#f59e0b" />
          </g>
        )}
        <text x={A[0] - 14} y={A[1]} fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={B[0] - 14} y={B[1] + 10} fontSize={13} fontWeight={900} fill="#1d4ed8">B</text>
        <text x={C[0] - 18} y={C[1] - 6} fontSize={12.5} fontWeight={900} fill="#b45309">C(C&apos;)</text>

        {/* Step 2+: symmetry points + dashed perp connectors */}
        {step >= 2 && (
          <g>
            <line x1={A[0]} y1={A[1]} x2={A2[0]} y2={A2[1]} stroke="#64748b" strokeDasharray="4 3" strokeWidth={1.6} />
            <line x1={B[0]} y1={B[1]} x2={B2[0]} y2={B2[1]} stroke="#64748b" strokeDasharray="4 3" strokeWidth={1.6} />
            <circle cx={A2[0]} cy={A2[1]} r={6} fill="#16a34a" />
            <circle cx={B2[0]} cy={B2[1]} r={6} fill="#16a34a" />
            <text x={A2[0] + 8} y={A2[1]} fontSize={13} fontWeight={900} fill="#047857">A&apos;(右4格)</text>
            <text x={B2[0] + 8} y={B2[1] + 10} fontSize={13} fontWeight={900} fill="#047857">B&apos;(右2格)</text>
          </g>
        )}

        {/* Step 3: connect A'-B'-C */}
        {step >= 3 && (
          <polygon points={`${A2[0]},${A2[1]} ${B2[0]},${B2[1]} ${C[0]},${C[1]}`} fill="rgba(16,185,129,0.22)" stroke="#059669" strokeWidth={2.8} />
        )}

        {/* Explanation bar */}
        <rect x={36} y={232} width={588} height={42} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={258} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e40af">{STEPS[step].desc}</text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {STEPS.map((s, idx) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setStep(idx)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: step === idx ? '#0284c7' : '#cbd5e1',
              background: step === idx ? '#0284c7' : '#ffffff',
              color: step === idx ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );
}
