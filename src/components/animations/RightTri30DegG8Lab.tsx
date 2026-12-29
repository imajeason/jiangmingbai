'use client';

import React, { useState } from 'react';

export default function RightTri30DegG8Lab() {
  const [hyp, setHyp] = useState<number>(10);
  const [showTwin, setShowTwin] = useState<boolean>(true);
  const shortLeg = hyp / 2;

  // Base right triangle: C(210, 206), A(210, 68), B(130, 206) -> 30 deg at A, 60 deg at B, 90 deg at C
  const cx = 210;
  const cy = 204;
  const ay = 66;
  const bx = 130;
  const dx = 290;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          含 30° 角的直角三角形：30° 所对直角边 = 斜边的一半（BC = ½ AB）！
        </text>

        {/* Main 30-60-90 triangle ABC */}
        <polygon points={`${cx},${ay} ${bx},${cy} ${cx},${cy}`} fill="rgba(37,99,235,0.18)" stroke="#2563eb" strokeWidth={2.8} />
        <line x1={bx} y1={cy} x2={cx} y2={cy} stroke="#e11d48" strokeWidth={4} />
        <rect x={cx - 12} y={cy - 12} width={12} height={12} fill="none" stroke="#1e293b" strokeWidth={1.8} />

        {/* Mirrored twin triangle ADC forming equilateral ABD! */}
        {showTwin && (
          <g>
            <polygon points={`${cx},${ay} ${cx},${cy} ${dx},${cy}`} fill="rgba(16,185,129,0.18)" stroke="#059669" strokeWidth={2.5} strokeDasharray="5 3" />
            <text x={dx + 8} y={cy + 8} fontSize={13} fontWeight={900} fill="#047857">D(60°)</text>
            <text x={cx + 14} y={ay + 42} fontSize={11.5} fontWeight={800} fill="#047857">30°</text>
            <text x={(cx + dx) / 2} y={cy + 18} textAnchor="middle" fontSize={12} fontWeight={800} fill="#047857">{shortLeg}</text>
          </g>
        )}

        <text x={cx} y={ay - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={cx - 16} y={ay + 42} fontSize={12} fontWeight={900} fill="#1d4ed8">30°</text>
        <text x={bx - 16} y={cy + 8} fontSize={13} fontWeight={900} fill="#1d4ed8">B(60°)</text>
        <text x={cx} y={cy + 18} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#1e293b">C</text>

        <text x={(cx + bx) / 2 - 22} y={(ay + cy) / 2} fontSize={13} fontWeight={900} fill="#1d4ed8">AB={hyp}</text>
        <text x={(bx + cx) / 2} y={cy + 18} textAnchor="middle" fontSize={13} fontWeight={900} fill="#be123c">BC={shortLeg}</text>

        {/* Right explanation card */}
        <rect x={344} y={48} width={282} height={178} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={485} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">“拼成等边三角形”秒懂证明</text>
        <text x={362} y={106} fontSize={12.5} fontWeight={700} fill="#334155">1. 把两个全等 Rt△ABC 沿 AC 拼起</text>
        <text x={362} y={132} fontSize={12.5} fontWeight={700} fill="#047857">2. 顶角 = 30°+30° = 60°，两底角 60°</text>
        <text x={362} y={158} fontSize={12.5} fontWeight={800} fill="#1d4ed8">3. ∴ △ABD 是等边三角形 ⇒ BD = AB</text>
        <rect x={360} y={174} width={250} height={38} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={485} y={198} textAnchor="middle" fontSize={14} fontWeight={900} fill="#be123c">
          ∴ BC = ½ BD = ½ AB = {shortLeg}
        </text>

        <rect x={36} y={238} width={588} height={34} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={260} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          两大前提缺一不可：① 必须是直角三角形；② 必须是 30° 角所对的那条直角边！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
          斜边 AB = {hyp} cm（30° 对边 BC = {shortLeg} cm）
          <input type="range" min={4} max={24} step={2} value={hyp} onChange={(e) => setHyp(Number(e.target.value))} />
        </label>
        <button
          type="button"
          onClick={() => setShowTwin((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #059669',
            background: showTwin ? '#ecfdf5' : '#ffffff',
            color: '#047857',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {showTwin ? '拆开右半边' : '一键拼成等边三角形'}
        </button>
      </div>
    </div>
  );
}
