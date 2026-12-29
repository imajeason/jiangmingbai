'use client';

import React, { useState } from 'react';

export default function CongruenceHLG8Lab() {
  // Leg a = 60..120 (vertical), Hypotenuse c = 150 (fixed) -> leg b = sqrt(c^2 - a^2) uniquely determined!
  const [legA, setLegA] = useState<number>(90);
  const hypC = 150;
  const legB = Math.sqrt(hypC * hypC - legA * legA);

  const cx = 120;
  const cy = 204;
  const ax = cx;
  const ay = cy - legA;
  const bx = cx + legB;
  const by = cy;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          斜边、直角边（HL）：直角三角形里，已知斜边和一条直角边即唯一确定！
        </text>

        {/* Horizontal ray for leg b */}
        <line x1={cx} y1={cy} x2={340} y2={cy} stroke="#94a3b8" strokeDasharray="5 4" strokeWidth={2} />

        {/* Right triangle */}
        <polygon points={`${ax},${ay} ${cx},${cy} ${bx},${by}`} fill="rgba(16,185,129,0.16)" stroke="#059669" strokeWidth={2.5} />
        <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#2563eb" strokeWidth={4} />
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#e11d48" strokeWidth={4} />
        <rect x={cx} y={cy - 14} width={14} height={14} fill="none" stroke="#1e293b" strokeWidth={2} />

        {/* Arc from A with radius hypC hitting ray uniquely at B */}
        <circle cx={bx} cy={by} r={6} fill="#e11d48" />
        <text x={ax - 12} y={ay + 4} textAnchor="end" fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={cx - 12} y={cy + 14} fontSize={13} fontWeight={900} fill="#1e293b">C(90°)</text>
        <text x={bx + 8} y={by + 14} fontSize={13} fontWeight={900} fill="#be123c">B(唯一交点)</text>

        <text x={cx - 14} y={(cy + ay) / 2} textAnchor="end" fontSize={12} fontWeight={800} fill="#2563eb">L={(legA / 15).toFixed(1)}</text>
        <text x={(ax + bx) / 2 + 12} y={(ay + by) / 2 - 4} fontSize={12} fontWeight={800} fill="#be123c">H={(hypC / 15).toFixed(1)}</text>
        <text x={(cx + bx) / 2} y={cy + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#047857">另一边自动锁定 {(legB / 15).toFixed(2)}</text>

        {/* Right explanation card */}
        <rect x={364} y={48} width={262} height={172} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={495} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">为什么 HL 是合法的“SSA”？</text>
        <text x={380} y={106} fontSize={12.5} fontWeight={700} fill="#334155">• 只要角 C = 90°，圆弧在射线</text>
        <text x={380} y={128} fontSize={12.5} fontWeight={700} fill="#334155">  右侧只能截出【唯一】交点 B！</text>
        <text x={380} y={156} fontSize={12.5} fontWeight={800} fill="#be123c">• 书写铁律：必须先写 Rt△</text>
        <text x={380} y={180} fontSize={12} fontWeight={700} fill="#047857">  在 Rt△ABC 和 Rt△DEF 中，</text>
        <text x={380} y={200} fontSize={12} fontWeight={700} fill="#047857">  ∵ AB=DE, AC=DF ∴ 全等 (HL)</text>

        <rect x={36} y={236} width={588} height={36} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={259} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          提醒：直角三角形同样能用 SSS / SAS / ASA / AAS，别一见直角就死套 HL！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 700, color: '#2563eb', flex: 1 }}>
          调节直角边 L = {(legA / 15).toFixed(1)}（固定斜边 H = 10.0，另一条直角边始终唯一锁定）：
          <input type="range" min={54} max={126} step={6} value={legA} onChange={(e) => setLegA(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
