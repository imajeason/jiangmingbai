'use client';

import React, { useState } from 'react';

export default function AngleBisectorPropsG8Lab() {
  // Vertex O(80, 145), rays OA (-30 deg) and OB (+30 deg), bisector horizontal along y=145!
  const [distOP, setDistOP] = useState<number>(170);
  const [showSlant, setShowSlant] = useState<boolean>(false);

  const ox = 80;
  const oy = 145;
  const rad = (30 * Math.PI) / 180;
  const px = ox + distOP;
  const py = oy;

  // Foot D on OA (-30 deg): proj = distOP * cos(30)
  const proj = distOP * Math.cos(rad);
  const dx = ox + proj * Math.cos(-rad);
  const dy = oy + proj * Math.sin(-rad);

  // Foot E on OB (+30 deg)
  const ex = ox + proj * Math.cos(rad);
  const ey = oy + proj * Math.sin(rad);

  const perpLen = (distOP * Math.sin(rad)) / 18; // scaled cm

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          角平分线的性质：平分线上任意点 P 到两边的【垂距】始终相等（PD = PE）！
        </text>

        {/* Angle rays OA, OB and bisector OC */}
        <line x1={ox} y1={oy} x2={ox + 260 * Math.cos(-rad)} y2={oy + 260 * Math.sin(-rad)} stroke="#1e293b" strokeWidth={2.5} />
        <line x1={ox} y1={oy} x2={ox + 260 * Math.cos(rad)} y2={oy + 260 * Math.sin(rad)} stroke="#1e293b" strokeWidth={2.5} />
        <line x1={ox} y1={oy} x2={346} y2={oy} stroke="#2563eb" strokeWidth={2.5} strokeDasharray="6 4" />

        {/* Perpendiculars PD and PE */}
        <line x1={px} y1={py} x2={dx} y2={dy} stroke="#16a34a" strokeWidth={3.2} />
        <line x1={px} y1={py} x2={ex} y2={ey} stroke="#16a34a" strokeWidth={3.2} />

        {/* Optional slant line trap */}
        {showSlant && (
          <line x1={px} y1={py} x2={ox + 225 * Math.cos(-rad)} y2={oy + 225 * Math.sin(-rad)} stroke="#e11d48" strokeWidth={2.5} strokeDasharray="4 3" />
        )}

        <circle cx={px} cy={py} r={6.5} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
        <circle cx={dx} cy={dy} r={4.5} fill="#16a34a" />
        <circle cx={ex} cy={ey} r={4.5} fill="#16a34a" />

        <text x={ox - 14} y={oy + 5} fontSize={13} fontWeight={900} fill="#1e293b">O</text>
        <text x={px + 10} y={py - 6} fontSize={13} fontWeight={900} fill="#1d4ed8">P</text>
        <text x={dx - 10} y={dy - 10} fontSize={12.5} fontWeight={900} fill="#047857">D(⊥)</text>
        <text x={ex - 10} y={ey + 18} fontSize={12.5} fontWeight={900} fill="#047857">E(⊥)</text>
        <text x={(px + dx) / 2 - 22} y={(py + dy) / 2} fontSize={12} fontWeight={800} fill="#047857">{perpLen.toFixed(1)}</text>
        <text x={(px + ex) / 2 - 22} y={(py + ey) / 2 + 8} fontSize={12} fontWeight={800} fill="#047857">{perpLen.toFixed(1)}</text>

        {/* Right card */}
        <rect x={368} y={50} width={258} height={176} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={497} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">实时垂距测量</text>
        <text x={497} y={108} textAnchor="middle" fontSize={17} fontWeight={900} fill="#059669">
          PD = PE = {perpLen.toFixed(1)} cm
        </text>
        <text x={386} y={140} fontSize={12} fontWeight={700} fill="#334155">推理三条件（缺一不可）：</text>
        <text x={386} y={162} fontSize={12} fontWeight={700} fill="#1d4ed8">① P 在 ∠AOB 平分线上</text>
        <text x={386} y={182} fontSize={12} fontWeight={700} fill="#047857">② PD ⊥ OA，PE ⊥ OB（垂距！）</text>
        <text x={386} y={204} fontSize={12} fontWeight={800} fill="#be123c">证明依据：△OPD ≌ △OPE (AAS)</text>

        <rect x={36} y={238} width={588} height={34} rx={8} fill={showSlant ? '#fff1f2' : '#ecfdf5'} stroke={showSlant ? '#fda4af' : '#6ee7b7'} />
        <text x={330} y={260} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={showSlant ? '#be123c' : '#065f46'}>
          {showSlant ? '⚠️ 红虚线不是垂线段！没有垂直符号不能直接写相等，必须指“垂距”！' : '辅助线金口诀：题目一旦出现角平分线，立刻想到“向两边作垂线”构造相等线段！'}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#2563eb' }}>
          沿角平分线拖动点 P（OP = {(distOP / 18).toFixed(1)} cm）
          <input type="range" min={80} max={220} step={5} value={distOP} onChange={(e) => setDistOP(Number(e.target.value))} />
        </label>
        <button
          type="button"
          onClick={() => setShowSlant((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #e11d48',
            background: showSlant ? '#e11d48' : '#ffffff',
            color: showSlant ? '#ffffff' : '#be123c',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {showSlant ? '隐藏斜线段反例' : '对比斜线段陷阱'}
        </button>
      </div>
    </div>
  );
}
