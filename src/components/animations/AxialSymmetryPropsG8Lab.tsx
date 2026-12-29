'use client';

import React, { useState } from 'react';

export default function AxialSymmetryPropsG8Lab() {
  const [axisX, setAxisX] = useState<number>(330);

  // Original triangle ABC on left of axis
  const A = [160, 74];
  const B = [110, 186];
  const C = [230, 174];

  const mirror = (pt: number[]) => [2 * axisX - pt[0], pt[1]];
  const A2 = mirror(A);
  const B2 = mirror(B);
  const C2 = mirror(C);

  const dA = Math.round((axisX - A[0]) / 20);
  const dC = Math.round((axisX - C[0]) / 20);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          轴对称的两大性质：① 两图形全等；② 对称轴【垂直平分】每对对称点连线！
        </text>

        {/* Symmetry axis l */}
        <line x1={axisX} y1={44} x2={axisX} y2={218} stroke="#e11d48" strokeWidth={3} strokeDasharray="7 4" />
        <text x={axisX} y={56} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#be123c">对称轴 l</text>

        {/* Connectors A-A' and C-C' */}
        <line x1={A[0]} y1={A[1]} x2={A2[0]} y2={A2[1]} stroke="#64748b" strokeDasharray="4 3" strokeWidth={1.6} />
        <line x1={C[0]} y1={C[1]} x2={C2[0]} y2={C2[1]} stroke="#64748b" strokeDasharray="4 3" strokeWidth={1.6} />
        {/* Right-angle marks on axis */}
        <rect x={axisX} y={A[1]} width={10} height={10} fill="none" stroke="#e11d48" strokeWidth={1.5} />
        <rect x={axisX} y={C[1] - 10} width={10} height={10} fill="none" stroke="#e11d48" strokeWidth={1.5} />

        {/* Left triangle ABC */}
        <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill="rgba(37,99,235,0.2)" stroke="#2563eb" strokeWidth={2.5} />
        <text x={A[0] - 12} y={A[1]} fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={B[0] - 14} y={B[1] + 12} fontSize={13} fontWeight={900} fill="#1d4ed8">B</text>
        <text x={C[0] - 4} y={C[1] + 18} fontSize={13} fontWeight={900} fill="#1d4ed8">C</text>

        {/* Right mirrored triangle A'B'C' */}
        <polygon points={`${A2[0]},${A2[1]} ${B2[0]},${B2[1]} ${C2[0]},${C2[1]}`} fill="rgba(16,185,129,0.2)" stroke="#059669" strokeWidth={2.5} />
        <text x={A2[0] + 6} y={A2[1]} fontSize={13} fontWeight={900} fill="#047857">A&apos;</text>
        <text x={B2[0] + 6} y={B2[1] + 12} fontSize={13} fontWeight={900} fill="#047857">B&apos;</text>
        <text x={C2[0] - 4} y={C2[1] + 18} fontSize={13} fontWeight={900} fill="#047857">C&apos;</text>

        {/* Distance labels */}
        <text x={(A[0] + axisX) / 2} y={A[1] - 6} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#1d4ed8">{dA}</text>
        <text x={(A2[0] + axisX) / 2} y={A[1] - 6} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#047857">{dA}</text>
        <text x={(C[0] + axisX) / 2} y={C[1] - 6} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#1d4ed8">{dC}</text>
        <text x={(C2[0] + axisX) / 2} y={C[1] - 6} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#047857">{dC}</text>

        {/* Bottom summary */}
        <rect x={36} y={228} width={588} height={46} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={248} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#065f46">
          结论：△ABC ≌ △A&apos;B&apos;C&apos;，且 l ⊥ AA&apos;、l 平分 AA&apos;（AM = A&apos;M = {dA}）！
        </text>
        <text x={330} y={266} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#047857">
          拖动下方滑块平移对称轴 l，观察右侧镜像图形同步移动，对应点距离始终严格相等！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 700, color: '#be123c', flex: 1 }}>
          左右平移对称轴 l：
          <input type="range" min={270} max={360} step={5} value={axisX} onChange={(e) => setAxisX(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
