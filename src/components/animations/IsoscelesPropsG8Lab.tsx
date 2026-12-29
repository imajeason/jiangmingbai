'use client';

import React, { useState } from 'react';

export default function IsoscelesPropsG8Lab() {
  const [topAngle, setTopAngle] = useState<number>(50);
  const baseAngle = (180 - topAngle) / 2;

  // Compute isosceles triangle centered at x=190, apex A at y=60, leg length L=148
  const ax = 190;
  const ay = 64;
  const halfRad = ((topAngle / 2) * Math.PI) / 180;
  const L = 148;
  const dx = L * Math.sin(halfRad);
  const dy = L * Math.cos(halfRad);
  const bx = ax - dx;
  const by = ay + dy;
  const cx = ax + dx;
  const cy = ay + dy;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          等腰三角形两大性质：① 等边对等角（∠B = ∠C）；② 顶角与底边“三线合一”！
        </text>

        {/* Triangle ABC */}
        <polygon points={`${ax},${ay} ${bx},${by} ${cx},${cy}`} fill="rgba(59,130,246,0.14)" stroke="#2563eb" strokeWidth={2.8} />
        {/* Three-in-one line AD */}
        <line x1={ax} y1={ay} x2={ax} y2={by} stroke="#e11d48" strokeWidth={2.8} strokeDasharray="6 3" />
        <rect x={ax} y={by - 12} width={12} height={12} fill="none" stroke="#e11d48" strokeWidth={1.6} />

        <text x={ax} y={ay - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">A (顶角 {topAngle}°)</text>
        <text x={bx - 14} y={by + 14} fontSize={12.5} fontWeight={900} fill="#047857">B ({baseAngle}°)</text>
        <text x={cx - 10} y={cy + 14} fontSize={12.5} fontWeight={900} fill="#047857">C ({baseAngle}°)</text>
        <text x={ax} y={by + 16} textAnchor="middle" fontSize={12} fontWeight={900} fill="#be123c">D</text>

        {/* Right properties panel */}
        <rect x={368} y={48} width={258} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={497} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">实时联动结论</text>

        <rect x={384} y={88} width={226} height={54} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={497} y={109} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">① 等边对等角（AB = AC）</text>
        <text x={497} y={131} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#047857">
          ∠B = ∠C = (180°-{topAngle}°)÷2 = {baseAngle}°
        </text>

        <rect x={384} y={152} width={226} height={64} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={497} y={173} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#be123c">② 红线 AD 三线合一：</text>
        <text x={497} y={192} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#9f1239">
          ∠BAD=∠CAD={topAngle / 2}° | BD=CD | AD⊥BC
        </text>
        <text x={497} y={208} textAnchor="middle" fontSize={11} fontWeight={600} fill="#be123c">知一推二，但仅限底边，腰上不重合！</text>

        <rect x={36} y={240} width={588} height={34} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={262} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          分类讨论铁律：底角必为锐角（&lt;90°）！若已知一角为钝角/直角，它只能是顶角！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 700, color: '#1d4ed8', flex: 1 }}>
          拖动顶角 ∠A = {topAngle}°（底角自动 = {baseAngle}°）：
          <input type="range" min={20} max={140} step={4} value={topAngle} onChange={(e) => setTopAngle(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
