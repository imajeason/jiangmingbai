'use client';

import React, { useState } from 'react';

type TransformMode = 'translate' | 'reflect' | 'overlap';

export default function CongruentIntroG8Lab() {
  const [mode, setMode] = useState<TransformMode>('translate');

  // Triangle ABC: A(120, 74), B(84, 198), C(224, 198)
  const A = [120, 74];
  const B = [84, 198];
  const C = [224, 198];

  // Triangle DEF depending on mode
  let D = [390, 74];
  let E = [354, 198];
  let F = [494, 198];
  if (mode === 'reflect') {
    // Mirrored across x=300
    D = [480, 74];
    E = [516, 198];
    F = [376, 198];
  } else if (mode === 'overlap') {
    D = [120, 74];
    E = [84, 198];
    F = [224, 198];
  }

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          全等三角形：平移、翻折、旋转后能够完全重合 ⇒ △ABC ≌ △DEF
        </text>

        {/* Triangle ABC */}
        <polygon
          points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`}
          fill="rgba(37, 99, 235, 0.2)"
          stroke="#2563eb"
          strokeWidth={2.5}
        />
        <text x={A[0]} y={A[1] - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={B[0] - 12} y={B[1] + 12} fontSize={13} fontWeight={900} fill="#1d4ed8">B</text>
        <text x={C[0] + 10} y={C[1] + 12} fontSize={13} fontWeight={900} fill="#1d4ed8">C</text>

        {/* Mirror axis when reflect */}
        {mode === 'reflect' && (
          <line x1={300} y1={52} x2={300} y2={214} stroke="#94a3b8" strokeDasharray="6 4" strokeWidth={2} />
        )}

        {/* Triangle DEF */}
        <polygon
          points={`${D[0]},${D[1]} ${E[0]},${E[1]} ${F[0]},${F[1]}`}
          fill="rgba(16, 185, 129, 0.25)"
          stroke="#059669"
          strokeWidth={2.5}
          strokeDasharray={mode === 'overlap' ? '6 3' : undefined}
        />
        <text x={D[0] + (mode === 'overlap' ? 20 : 0)} y={D[1] - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#047857">
          {mode === 'overlap' ? '(D重合)' : 'D'}
        </text>
        <text x={E[0] + (mode === 'reflect' ? 10 : -14)} y={E[1] + (mode === 'overlap' ? 28 : 12)} fontSize={13} fontWeight={900} fill="#047857">
          {mode === 'overlap' ? 'E重合' : 'E'}
        </text>
        <text x={F[0] + (mode === 'reflect' ? -14 : 10)} y={F[1] + (mode === 'overlap' ? 28 : 12)} fontSize={13} fontWeight={900} fill="#047857">
          {mode === 'overlap' ? 'F重合' : 'F'}
        </text>

        {/* Right/Bottom notation rule */}
        <rect x={36} y={226} width={588} height={48} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={248} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e3a8a">
          书写铁律：△ABC ≌ △DEF —— 对应顶点字母必须按顺序一一对齐（A↔D，B↔E，C↔F）！
        </text>
        <text x={330} y={267} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">
          {mode === 'translate' && '平移全等：形状与大小丝毫未变，只改变了位置。'}
          {mode === 'reflect' && '翻折（轴对称）全等：左右翻转后依然能严丝合缝地完全重合！'}
          {mode === 'overlap' && '完全重合验证：A 与 D、B 与 E、C 与 F 严丝合缝叠在一起！'}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {([
          { k: 'translate' as const, l: '平移变换' },
          { k: 'reflect' as const, l: '翻折（镜像）变换' },
          { k: 'overlap' as const, l: '一键重合验证 ✓' },
        ]).map((item) => (
          <button
            key={item.k}
            type="button"
            onClick={() => setMode(item.k)}
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: mode === item.k ? '#0284c7' : '#cbd5e1',
              background: mode === item.k ? '#0284c7' : '#ffffff',
              color: mode === item.k ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.l}
          </button>
        ))}
      </div>
    </div>
  );
}
