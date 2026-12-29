'use client';

import React, { useState } from 'react';

export default function AngleBisectorConverseG8Lab() {
  // Angle O(80, 145), rays at -30 deg and +30 deg. Move P vertically offset dyP (-40..40) at x=240
  const [offsetY, setOffsetY] = useState<number>(-16);

  const ox = 80;
  const oy = 145;
  const rad = (30 * Math.PI) / 180;
  const px = 240;
  const py = oy + offsetY;

  // Distance from P to OA (angle -30 deg) and OB (angle +30 deg)
  const vx = px - ox;
  const vy = py - oy;
  // Normal to OA (-sin(-30), cos(-30)) = (0.5, 0.866)
  const d1 = Math.abs(vx * Math.sin(rad) + vy * Math.cos(rad));
  // Normal to OB (sin(30), -cos(30))
  const d2 = Math.abs(vx * Math.sin(rad) - vy * Math.cos(rad));

  const isEqual = Math.abs(offsetY) === 0;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          角平分线的判定：角内部到两边垂距相等的点，必在角平分线上（HL）！
        </text>

        {/* Rays OA, OB */}
        <line x1={ox} y1={oy} x2={ox + 250 * Math.cos(-rad)} y2={oy + 250 * Math.sin(-rad)} stroke="#1e293b" strokeWidth={2.5} />
        <line x1={ox} y1={oy} x2={ox + 250 * Math.cos(rad)} y2={oy + 250 * Math.sin(rad)} stroke="#1e293b" strokeWidth={2.5} />
        {/* Faint center bisector guide */}
        <line x1={ox} y1={oy} x2={336} y2={oy} stroke={isEqual ? '#16a34a' : '#cbd5e1'} strokeWidth={isEqual ? 3 : 1.5} strokeDasharray="5 4" />

        {/* Ray OP */}
        <line x1={ox} y1={oy} x2={px} y2={py} stroke={isEqual ? '#16a34a' : '#e11d48'} strokeWidth={2.5} />
        <circle cx={px} cy={py} r={7} fill={isEqual ? '#16a34a' : '#e11d48'} stroke="#ffffff" strokeWidth={2} />
        <text x={px + 12} y={py + 4} fontSize={13} fontWeight={900} fill={isEqual ? '#15803d' : '#be123c'}>P</text>
        <text x={ox - 14} y={oy + 5} fontSize={13} fontWeight={900} fill="#1e293b">O</text>

        {/* Right measurement & verdict */}
        <rect x={364} y={48} width={262} height={178} rx={12} fill="#ffffff" stroke={isEqual ? '#16a34a' : '#cbd5e1'} strokeWidth={isEqual ? 2.2 : 1.4} />
        <text x={495} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">到两边垂距实时对比</text>
        <text x={495} y={108} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#2563eb">到 OA 垂距 PD = {(d1 / 16).toFixed(2)} cm</text>
        <text x={495} y={134} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#ea580c">到 OB 垂距 PE = {(d2 / 16).toFixed(2)} cm</text>

        <rect x={380} y={152} width={230} height={58} rx={8} fill={isEqual ? '#dcfce7' : '#fff1f2'} stroke={isEqual ? '#16a34a' : '#fda4af'} />
        <text x={495} y={176} textAnchor="middle" fontSize={13.5} fontWeight={900} fill={isEqual ? '#15803d' : '#be123c'}>
          {isEqual ? '✓ PD = PE！点 P 精准落在平分线上' : '✗ PD ≠ PE，点 P 偏离角平分线'}
        </text>
        <text x={495} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#475569">
          {isEqual ? '依据：Rt△OPD ≌ Rt△OPE (HL)' : '把滑块调到 0 让两垂距相等试试！'}
        </text>

        <rect x={36} y={238} width={588} height={34} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={260} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          互逆口诀：性质（知平分 → 证垂距等，AAS）；判定（知垂距等 → 证平分，HL）！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155', flex: 1 }}>
          上下移动点 P（偏离中心 = {offsetY}）：
          <input type="range" min={-36} max={36} step={4} value={offsetY} onChange={(e) => setOffsetY(Number(e.target.value))} />
        </label>
        <button
          type="button"
          onClick={() => setOffsetY(0)}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #16a34a',
            background: '#16a34a',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          一键归中（PD = PE）
        </button>
      </div>
    </div>
  );
}
