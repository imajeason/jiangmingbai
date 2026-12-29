'use client';

import React, { useState } from 'react';

export default function TriangleAngleBisectorG8Lab() {
  const [angleA, setAngleA] = useState<number>(70);
  const half = angleA / 2;

  // Vertex A at (210, 58), symmetric rays for clean visual
  const ax = 210;
  const ay = 58;
  const radHalf = (half * Math.PI) / 180;
  const lenB = 165;
  const lenC = 190;
  const bx = ax - lenB * Math.sin(radHalf);
  const by = ay + lenB * Math.cos(radHalf);
  const cx = ax + lenC * Math.sin(radHalf);
  const cy = ay + lenC * Math.cos(radHalf);

  // Intersection D of vertical bisector x = ax with segment BC
  const t = (ax - bx) / (cx - bx);
  const dx = ax;
  const dy = by + t * (cy - by);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          三角形的角平分线：平分内角 ∠BAC，它是有限长的【线段 AD】！
        </text>

        <polygon points={`${ax},${ay} ${bx},${by} ${cx},${cy}`} fill="rgba(59, 130, 246, 0.1)" stroke="#2563eb" strokeWidth={2.5} />

        {/* Angle bisector segment AD */}
        <line x1={ax} y1={ay} x2={dx} y2={dy} stroke="#e11d48" strokeWidth={3} />
        <circle cx={dx} cy={dy} r={5} fill="#e11d48" />

        <text x={ax} y={ay - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={bx - 12} y={by + 14} fontSize={13} fontWeight={900} fill="#1d4ed8">B</text>
        <text x={cx + 10} y={cy + 14} fontSize={13} fontWeight={900} fill="#1d4ed8">C</text>
        <text x={dx} y={dy + 18} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#be123c">D</text>

        {/* Angle labels */}
        <text x={ax - 22} y={ay + 54} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">{half}°</text>
        <text x={ax + 22} y={ay + 54} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">{half}°</text>

        {/* Right info card */}
        <rect x={368} y={48} width={256} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={496} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">角平分线核心结论</text>
        <text x={496} y={108} textAnchor="middle" fontSize={15} fontWeight={900} fill="#be123c">
          ∠BAD = ∠CAD = ½ ∠BAC
        </text>
        <text x={496} y={134} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0284c7">
          {half}° = {half}° = ½ × {angleA}°
        </text>

        <rect x={384} y={152} width={224} height={62} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={496} y={174} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">概念辨析（高频判断题）：</text>
        <text x={496} y={194} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#9f1239">三角形的角平分线是【线段】</text>
        <text x={496} y={209} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#9f1239">普通角的平分线是【射线】</text>

        <rect x={36} y={242} width={588} height={32} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={263} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
          三角形的三条角平分线都在三角形内部，且交于同一点（内心）！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        {[40, 60, 70, 90, 110].map((ang) => (
          <button
            key={ang}
            type="button"
            onClick={() => setAngleA(ang)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: angleA === ang ? '#0284c7' : '#cbd5e1',
              background: angleA === ang ? '#0284c7' : '#ffffff',
              color: angleA === ang ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            ∠BAC = {ang}°
          </button>
        ))}
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          调顶角 = {angleA}°
          <input type="range" min={36} max={116} step={2} value={angleA} onChange={(e) => setAngleA(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
