'use client';

import React, { useState } from 'react';

export default function TriangleAngleSumG8Lab() {
  const [angleB, setAngleB] = useState<number>(55);
  const [angleC, setAngleC] = useState<number>(65);
  const [showParallel, setShowParallel] = useState<boolean>(true);

  const angleA = 180 - angleB - angleC;

  // Draw triangle with base BC on y = 205
  const bx = 110;
  const by = 205;
  const cx = 360;
  const cy = 205;
  const baseLen = cx - bx; // 250
  const radB = (angleB * Math.PI) / 180;
  const radC = (angleC * Math.PI) / 180;
  const cotB = 1 / Math.tan(radB);
  const cotC = 1 / Math.tan(radC);
  const h = Math.min(130, baseLen / (cotB + cotC));
  const ax = bx + h * cotB;
  const ay = by - h;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          三角形内角和 = 180°：过顶点 A 作平行线 DE ∥ BC，内错角拼成平角！
        </text>

        {/* Auxiliary parallel line DE through A */}
        {showParallel && (
          <g>
            <line x1={64} y1={ay} x2={398} y2={ay} stroke="#059669" strokeWidth={2.5} strokeDasharray="6 4" />
            <text x={58} y={ay + 4} textAnchor="end" fontSize={12.5} fontWeight={900} fill="#047857">D</text>
            <text x={406} y={ay + 4} fontSize={12.5} fontWeight={900} fill="#047857">E</text>
            <text x={ax - 44} y={ay + 18} textAnchor="middle" fontSize={12} fontWeight={900} fill="#2563eb">∠1={angleB}°</text>
            <text x={ax + 44} y={ay + 18} textAnchor="middle" fontSize={12} fontWeight={900} fill="#ea580c">∠2={angleC}°</text>
          </g>
        )}

        {/* Triangle */}
        <polygon points={`${ax},${ay} ${bx},${by} ${cx},${cy}`} fill="rgba(59, 130, 246, 0.12)" stroke="#1e293b" strokeWidth={2.5} />
        <text x={ax} y={ay - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1e293b">A</text>
        <text x={ax} y={ay + 26} textAnchor="middle" fontSize={12} fontWeight={900} fill="#7c3aed">{angleA}°</text>

        <text x={bx - 12} y={by + 12} fontSize={13} fontWeight={900} fill="#2563eb">B</text>
        <text x={bx + 26} y={by - 8} fontSize={12} fontWeight={900} fill="#2563eb">{angleB}°</text>

        <text x={cx + 8} y={cy + 12} fontSize={13} fontWeight={900} fill="#ea580c">C</text>
        <text x={cx - 34} y={by - 8} fontSize={12} fontWeight={900} fill="#ea580c">{angleC}°</text>

        {/* Right proof panel */}
        <rect x={428} y={48} width={202} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={529} y={74} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">严谨证明步骤</text>
        <text x={442} y={102} fontSize={12} fontWeight={700} fill="#047857">作 DE ∥ BC（过点 A）</text>
        <text x={442} y={128} fontSize={12} fontWeight={700} fill="#2563eb">⇒ ∠1 = ∠B = {angleB}°（内错角）</text>
        <text x={442} y={154} fontSize={12} fontWeight={700} fill="#ea580c">⇒ ∠2 = ∠C = {angleC}°（内错角）</text>
        <text x={442} y={182} fontSize={12} fontWeight={800} fill="#7c3aed">又 ∠1 + ∠A + ∠2 = 180°</text>
        <text x={442} y={210} fontSize={13} fontWeight={900} fill="#1e3a8a">
          ∴ {angleB}° + {angleA}° + {angleC}° = 180°
        </text>

        <rect x={36} y={240} width={588} height={34} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={262} textAnchor="middle" fontSize={13} fontWeight={800} fill="#065f46">
          拖动 ∠B 和 ∠C，观察 ∠A 自动变化，三者之和永远严格锁定 180°！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#2563eb' }}>
          ∠B = {angleB}°
          <input
            type="range"
            min={25}
            max={120 - angleC + 25}
            step={5}
            value={angleB}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v + angleC <= 155) setAngleB(v);
            }}
          />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#ea580c' }}>
          ∠C = {angleC}°
          <input
            type="range"
            min={25}
            max={155 - angleB}
            step={5}
            value={angleC}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v + angleB <= 155) setAngleC(v);
            }}
          />
        </label>
        <button
          type="button"
          onClick={() => setShowParallel((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #059669',
            background: showParallel ? '#ecfdf5' : '#ffffff',
            color: '#047857',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {showParallel ? '隐藏平行辅助线 DE' : '显示平行辅助线 DE'}
        </button>
      </div>
    </div>
  );
}
