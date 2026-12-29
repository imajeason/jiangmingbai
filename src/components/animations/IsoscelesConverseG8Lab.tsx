'use client';

import React, { useState } from 'react';

export default function IsoscelesConverseG8Lab() {
  const [step, setStep] = useState<number>(3);

  // Classic model: Angle bisector OB + parallel line DE || OA -> Isosceles triangle!
  // Ray OA horizontal y=200 from O(80,200) to (320,200)
  // Ray OC at -56 deg from O(80,200)
  // Bisector OB at -28 deg from O(80,200), hits parallel line y=126 at B!
  // Parallel line DE along y=126 intersects OC at D and bisector OB at B
  const ox = 80;
  const oy = 200;
  const yPar = 126;
  const radC = (56 * Math.PI) / 180;
  const radB = (28 * Math.PI) / 180;
  const dx = ox + (oy - yPar) / Math.tan(radC); // ~130
  const bx = ox + (oy - yPar) / Math.tan(radB); // ~219

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          等腰三角形判定（等角对等边）+ 压轴黄金模型：“角平分线 + 平行线 ⇒ 等腰”
        </text>

        {/* Left geometry diagram */}
        <rect x={36} y={44} width={296} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        {/* Rays OA, OC */}
        <line x1={ox} y1={oy} x2={310} y2={oy} stroke="#1e293b" strokeWidth={2.5} />
        <line x1={ox} y1={oy} x2={ox + 165 * Math.cos(-radC)} y2={oy + 165 * Math.sin(-radC)} stroke="#1e293b" strokeWidth={2.5} />
        {/* Parallel line DB || OA */}
        <line x1={dx} y1={yPar} x2={306} y2={yPar} stroke="#2563eb" strokeWidth={2.5} strokeDasharray="5 3" />
        {/* Bisector OB */}
        <line x1={ox} y1={oy} x2={bx + 54} y2={yPar - 54 * Math.tan(radB)} stroke="#e11d48" strokeWidth={2.5} />

        {/* Highlight isosceles triangle ODB when step >= 3 */}
        {step >= 3 && (
          <polygon points={`${ox},${oy} ${dx},${yPar} ${bx},${yPar}`} fill="rgba(16,185,129,0.22)" stroke="#059669" strokeWidth={3} />
        )}

        <text x={ox - 12} y={oy + 6} fontSize={13} fontWeight={900} fill="#1e293b">O</text>
        <text x={314} y={oy + 4} fontSize={12.5} fontWeight={800} fill="#1e293b">A</text>
        <text x={dx - 14} y={yPar - 6} fontSize={13} fontWeight={900} fill="#1d4ed8">D</text>
        <text x={bx + 8} y={yPar - 8} fontSize={13} fontWeight={900} fill="#be123c">B</text>

        {/* Angle markers 1, 2, 3 */}
        <text x={ox + 40} y={oy - 32} fontSize={12} fontWeight={900} fill={step >= 1 ? '#e11d48' : '#94a3b8'}>∠1</text>
        <text x={ox + 56} y={oy - 8} fontSize={12} fontWeight={900} fill={step >= 1 ? '#e11d48' : '#94a3b8'}>∠2</text>
        <text x={bx - 34} y={yPar + 16} fontSize={12} fontWeight={900} fill={step >= 2 ? '#2563eb' : '#94a3b8'}>∠3</text>

        {/* Right deduction steps */}
        <rect x={348} y={44} width={276} height={180} rx={12} fill="#ffffff" stroke="#0284c7" strokeWidth={1.8} />
        <text x={486} y={72} textAnchor="middle" fontSize={14} fontWeight={900} fill="#0369a1">三步锁死等腰 △ODB</text>
        <text x={366} y={102} fontSize={12.5} fontWeight={step >= 1 ? 800 : 600} fill={step >= 1 ? '#be123c' : '#94a3b8'}>
          ① ∵ OB 平分 ∠AOC ⇒ ∠1 = ∠2
        </text>
        <text x={366} y={132} fontSize={12.5} fontWeight={step >= 2 ? 800 : 600} fill={step >= 2 ? '#1d4ed8' : '#94a3b8'}>
          ② ∵ DB ∥ OA ⇒ ∠3 = ∠2（内错角）
        </text>
        <text x={366} y={162} fontSize={12.5} fontWeight={step >= 3 ? 900 : 600} fill={step >= 3 ? '#047857' : '#94a3b8'}>
          ③ ∴ ∠1 = ∠3 ⇒ DO = DB（等角对等边！）
        </text>
        <rect x={364} y={178} width={244} height={34} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={486} y={200} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">
          口诀：平行 + 角平分 ⇒ 必出等腰！
        </text>

        <rect x={36} y={236} width={588} height={36} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={330} y={259} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#be123c">
          避坑：等角对等边只能在【同一个三角形】中直接用！跨三角形必须证全等！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {['0. 看图形', '1. 角平分得∠1=∠2', '2. 平行得∠3=∠2', '3. 等角对等边 DO=DB'].map((lbl, i) => (
          <button
            key={lbl}
            type="button"
            onClick={() => setStep(i)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: step === i ? '#0284c7' : '#cbd5e1',
              background: step === i ? '#0284c7' : '#ffffff',
              color: step === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {lbl}
          </button>
        ))}
      </div>
    </div>
  );
}
