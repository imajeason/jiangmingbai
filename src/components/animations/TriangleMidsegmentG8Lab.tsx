'use client';

import React, { useState } from 'react';

export default function TriangleMidsegmentG8Lab() {
  const [bc, setBc] = useState<number>(12);
  const [showAllThree, setShowAllThree] = useState<boolean>(false);

  const de = bc / 2;
  // Triangle A(176, 60), B(84, 204), C(292, 204)
  const A = [176, 60];
  const B = [84, 204];
  const C = [292, 204];
  const D = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; // mid of AB
  const E = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]; // mid of AC
  const F = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]; // mid of BC

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          三角形的中位线定理：DE ∥ BC 且 DE = ½ BC（位置平行，数量一半！）
        </text>

        {/* Main triangle */}
        <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill="rgba(59,130,246,0.1)" stroke="#1e293b" strokeWidth={2.5} />

        {/* Highlight center triangle when all three shown */}
        {showAllThree && (
          <g>
            <polygon points={`${D[0]},${D[1]} ${E[0]},${E[1]} ${F[0]},${F[1]}`} fill="rgba(16,185,129,0.25)" stroke="#059669" strokeWidth={2.2} />
            <circle cx={F[0]} cy={F[1]} r={4.5} fill="#059669" />
            <text x={F[0]} y={F[1] + 18} textAnchor="middle" fontSize={12} fontWeight={900} fill="#047857">F(中点)</text>
          </g>
        )}

        {/* Midsegment DE */}
        <line x1={D[0]} y1={D[1]} x2={E[0]} y2={E[1]} stroke="#e11d48" strokeWidth={3.5} />
        <circle cx={D[0]} cy={D[1]} r={5} fill="#e11d48" />
        <circle cx={E[0]} cy={E[1]} r={5} fill="#e11d48" />

        <text x={A[0]} y={A[1] - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1e293b">A</text>
        <text x={B[0] - 12} y={B[1] + 12} fontSize={13} fontWeight={900} fill="#1e293b">B</text>
        <text x={C[0] + 8} y={C[1] + 12} fontSize={13} fontWeight={900} fill="#1e293b">C</text>
        <text x={D[0] - 16} y={D[1] + 4} fontSize={12.5} fontWeight={900} fill="#be123c">D</text>
        <text x={E[0] + 10} y={E[1] + 4} fontSize={12.5} fontWeight={900} fill="#be123c">E</text>

        <text x={(D[0] + E[0]) / 2} y={D[1] - 8} textAnchor="middle" fontSize={13} fontWeight={900} fill="#be123c">DE = {de}</text>
        <text x={(B[0] + C[0]) / 2} y={B[1] + (showAllThree ? 32 : 18)} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">BC = {bc}</text>

        {/* Right summary */}
        <rect x={338} y={48} width={288} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={482} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">双重结论与推论</text>
        <text x={356} y={106} fontSize={13} fontWeight={800} fill="#1d4ed8">① 位置关系：DE ∥ BC</text>
        <text x={356} y={134} fontSize={13} fontWeight={800} fill="#be123c">② 数量关系：DE = ½ BC = {de}</text>
        <text x={356} y={162} fontSize={12} fontWeight={700} fill="#047857">③ 三条中位线分成 4 个全等小三角形：</text>
        <text x={356} y={184} fontSize={12} fontWeight={800} fill="#065f46">   中点△DEF 周长 = ½ 原周长，面积 = ¼ 原面积</text>
        <text x={356} y={212} fontSize={11.5} fontWeight={700} fill="#64748b">辨析：中位线连“两中点”，中线连“顶点与中点”！</text>

        <rect x={36} y={242} width={588} height={32} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={263} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
          压轴结论：顺次连接任意四边形四边中点所得的中点四边形，一定是平行四边形！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
          底边 BC = {bc}（中位线 DE 自动 = {de}）
          <input type="range" min={6} max={18} step={2} value={bc} onChange={(e) => setBc(Number(e.target.value))} />
        </label>
        <button
          type="button"
          onClick={() => setShowAllThree((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #059669',
            background: showAllThree ? '#059669' : '#ffffff',
            color: showAllThree ? '#ffffff' : '#047857',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {showAllThree ? '只看一条中位线 DE' : '画出全部三条中位线（4等分面积）'}
        </button>
      </div>
    </div>
  );
}
