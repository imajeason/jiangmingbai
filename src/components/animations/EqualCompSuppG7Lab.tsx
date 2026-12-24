'use client';

import React, { useState } from 'react';

export default function EqualCompSuppG7Lab() {
  const [overlap, setOverlap] = useState<number>(35); // ∠BOC

  const aoc = 90 - overlap;
  const bod = 90 - overlap;

  const ox = 165;
  const oy = 152;
  const r = 105;
  const pt = (deg: number, len = r) => ({
    x: ox + len * Math.cos((deg * Math.PI) / 180),
    y: oy - len * Math.sin((deg * Math.PI) / 180),
  });

  // Right angle 1: OA (0 deg) to OB (90 deg)
  // Right angle 2: OC (90 - overlap deg) to OD (180 - overlap deg)
  const pA = pt(0);
  const pC = pt(90 - overlap);
  const pB = pt(90);
  const pD = pt(180 - overlap);

  const s1 = pt(90 - overlap, 56);
  const s2 = pt(90, 56);
  const s3 = pt(180 - overlap, 56);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          旋转第二块直角三角板：重叠公共角 ∠BOC = {overlap}°（观察蓝色 ∠AOC 与绿色 ∠BOD！）
        </div>
        <input type="range" min={10} max={75} value={overlap} onChange={(e) => setOverlap(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 330 176" style={{ width: '100%', maxWidth: 400, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* ∠AOC */}
          <path d={`M ${ox} ${oy} L ${ox + 56} ${oy} A 56 56 0 0 0 ${s1.x} ${s1.y} Z`} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={1.8} />
          {/* Overlap ∠BOC */}
          <path d={`M ${ox} ${oy} L ${s1.x} ${s1.y} A 56 56 0 0 0 ${s2.x} ${s2.y} Z`} fill="#fde68a" stroke="#d97706" strokeWidth={1.8} />
          {/* ∠BOD */}
          <path d={`M ${ox} ${oy} L ${s2.x} ${s2.y} A 56 56 0 0 0 ${s3.x} ${s3.y} Z`} fill="#6ee7b7" stroke="#059669" strokeWidth={1.8} />

          <line x1={ox} y1={oy} x2={pA.x} y2={pA.y} stroke="#1d4ed8" strokeWidth={3} />
          <line x1={ox} y1={oy} x2={pB.x} y2={pB.y} stroke="#1d4ed8" strokeWidth={3} />
          <line x1={ox} y1={oy} x2={pC.x} y2={pC.y} stroke="#059669" strokeWidth={3} />
          <line x1={ox} y1={oy} x2={pD.x} y2={pD.y} stroke="#059669" strokeWidth={3} />
          <circle cx={ox} cy={oy} r={4.5} fill="#0f172a" />

          <text x={pA.x + 8} y={pA.y + 4} fontSize={13} fontWeight={800} fill="#1d4ed8">A</text>
          <text x={pB.x} y={pB.y - 8} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1d4ed8">B</text>
          <text x={pC.x + 8} y={pC.y - 4} fontSize={13} fontWeight={800} fill="#059669">C</text>
          <text x={pD.x - 10} y={pD.y - 4} fontSize={13} fontWeight={800} fill="#059669">D</text>
          <text x={ox} y={170} textAnchor="middle" fontSize={12} fontWeight={800} fill="#0f172a">
            ∠AOB = 90°，∠COD = 90° ⇒ ∠AOC ({aoc}°) 永远等于 ∠BOD ({bod}°)
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>纯逻辑推理：</strong>因为 ∠AOC + ∠BOC = 90°，且 ∠BOD + ∠BOC = 90°，所以 <strong>∠AOC = ∠BOD = {aoc}°</strong>（同角的余角相等）！
      </div>
    </div>
  );
}
