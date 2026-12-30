'use client';

import React, { useState } from 'react';

export default function RightTriHypMedianG8Lab() {
  const [hyp, setHyp] = useState<number>(10);
  const [showRect, setShowRect] = useState<boolean>(true);
  const med = hyp / 2;

  // Right triangle ABC: C(96, 198), A(96, 74), B(288, 198). Midpoint D(192, 136).
  // Completing rectangle ACBE with E(288, 74)!
  const A = [96, 74];
  const C = [96, 198];
  const B = [288, 198];
  const E = [288, 74];
  const D = [192, 136];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          直角三角形斜边中线定理：CD = ½ AB = AD = BD（补成矩形瞬间秒懂！）
        </text>

        {/* Optional invisible rectangle completion */}
        {showRect && (
          <g>
            <polygon points={`${A[0]},${A[1]} ${E[0]},${E[1]} ${B[0]},${B[1]}`} fill="rgba(16,185,129,0.1)" stroke="#10b981" strokeWidth={2} strokeDasharray="6 4" />
            <line x1={D[0]} y1={D[1]} x2={E[0]} y2={E[1]} stroke="#10b981" strokeWidth={2} strokeDasharray="5 3" />
            <text x={E[0] + 8} y={E[1] - 4} fontSize={12.5} fontWeight={800} fill="#047857">E(补成矩形)</text>
          </g>
        )}

        {/* Right triangle ABC */}
        <polygon points={`${A[0]},${A[1]} ${C[0]},${C[1]} ${B[0]},${B[1]}`} fill="rgba(59,130,246,0.16)" stroke="#2563eb" strokeWidth={2.8} />
        <rect x={C[0]} y={C[1] - 14} width={14} height={14} fill="none" stroke="#1e293b" strokeWidth={1.8} />

        {/* Median CD */}
        <line x1={C[0]} y1={C[1]} x2={D[0]} y2={D[1]} stroke="#e11d48" strokeWidth={3.5} />
        <circle cx={D[0]} cy={D[1]} r={5.5} fill="#e11d48" />

        <text x={A[0] - 12} y={A[1]} fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={C[0] - 14} y={C[1] + 12} fontSize={13} fontWeight={900} fill="#1e293b">C(90°)</text>
        <text x={B[0] + 8} y={B[1] + 12} fontSize={13} fontWeight={900} fill="#1d4ed8">B</text>
        <text x={D[0] + 10} y={D[1] + 6} fontSize={13} fontWeight={900} fill="#be123c">D(中点)</text>

        <text x={136} y={168} fontSize={12.5} fontWeight={900} fill="#be123c">CD={med}</text>
        <text x={132} y={106} fontSize={12} fontWeight={800} fill="#1d4ed8">AD={med}</text>
        <text x={242} y={168} fontSize={12} fontWeight={800} fill="#1d4ed8">BD={med}</text>

        {/* Right explanation card */}
        <rect x={346} y={48} width={280} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={486} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">为什么 CD 必等于 ½ AB？</text>
        <text x={364} y={106} fontSize={12.5} fontWeight={700} fill="#047857">1. 把 Rt△ABC 补成矩形 ACBE</text>
        <text x={364} y={132} fontSize={12.5} fontWeight={700} fill="#1d4ed8">2. 矩形对角线相等且互相平分：</text>
        <text x={364} y={156} fontSize={13.5} fontWeight={900} fill="#be123c">   CD = ½ CE = ½ AB = {med}</text>
        <rect x={362} y={172} width={248} height={44} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={486} y={192} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">实战神器：CD=AD=BD 瞬间造出</text>
        <text x={486} y={208} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">两个等腰三角形，倒角求边无敌！</text>

        <rect x={36} y={240} width={588} height={34} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={262} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          辅助线条件反射：几何题一旦同时出现“直角”和“斜边中点”，立刻连斜边中线！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
          斜边 AB = {hyp}（斜边中线 CD = {med}）
          <input type="range" min={6} max={24} step={2} value={hyp} onChange={(e) => setHyp(Number(e.target.value))} />
        </label>
        <button
          type="button"
          onClick={() => setShowRect((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #059669',
            background: showRect ? '#ecfdf5' : '#ffffff',
            color: '#047857',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {showRect ? '隐藏补全矩形' : '一键补全隐形矩形'}
        </button>
      </div>
    </div>
  );
}
