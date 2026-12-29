'use client';

import React, { useState } from 'react';

export default function CongruenceSSSG8Lab() {
  const [push, setPush] = useState<number>(36);

  // Quad top shifts right by `push` (deforms easily!)
  const qx = push;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          边边边（SSS）：三边长度一旦固定，三角形形状唯一锁定（稳定性）！
        </text>

        {/* Left: Rigid Triangle */}
        <rect x={36} y={44} width={286} height={176} rx={12} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={179} y={68} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#065f46">三角形框架（三边固定：5, 6, 7）</text>
        <polygon points="172,92 104,192 252,192" fill="rgba(16,185,129,0.18)" stroke="#059669" strokeWidth={4} strokeLinejoin="round" />
        <circle cx={172} cy={92} r={5} fill="#065f46" />
        <circle cx={104} cy={192} r={5} fill="#065f46" />
        <circle cx={252} cy={192} r={5} fill="#065f46" />
        <text x={126} y={142} fontSize={12} fontWeight={800} fill="#047857">5</text>
        <text x={224} y={142} fontSize={12} fontWeight={800} fill="#047857">6</text>
        <text x={178} y={208} textAnchor="middle" fontSize={12} fontWeight={800} fill="#047857">7（纹丝不动！）</text>

        {/* Right: Deformable Quad */}
        <rect x={338} y={44} width={286} height={176} rx={12} fill="#fff1f2" stroke="#fda4af" />
        <text x={481} y={68} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#be123c">四边形框架（四边固定，一推就歪！）</text>
        <polygon
          points={`${408 + qx},98 ${528 + qx},98 528,192 408,192`}
          fill="rgba(225,29,72,0.14)"
          stroke="#e11d48"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <circle cx={408 + qx} cy={98} r={5} fill="#9f1239" />
        <circle cx={528 + qx} cy={98} r={5} fill="#9f1239" />
        <circle cx={528} cy={192} r={5} fill="#9f1239" />
        <circle cx={408} cy={192} r={5} fill="#9f1239" />
        <text x={481} y={210} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">
          四边长没变，但形状已经歪了 {qx}°！
        </text>

        {/* Proof notation bar */}
        <rect x={36} y={232} width={588} height={42} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={258} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#1e3a8a">
          SSS 规范书写：在 △ABC 与 △DEF 中，∵ AB=DE，BC=EF，AC=DF，∴ △ABC ≌ △DEF（SSS）
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 700, color: '#334155', flex: 1 }}>
          施加水平推力（观察右侧四边形轻易变形，左侧三角形牢不可破）：
          <input type="range" min={-36} max={44} step={4} value={push} onChange={(e) => setPush(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
