'use client';

import React, { useState } from 'react';

export default function PerpBisectorPropsG8Lab() {
  const [py, setPy] = useState<number>(84);

  // Segment AB horizontal from (110, 196) to (310, 196), midpoint M at (210, 196)
  const ax = 110;
  const ay = 196;
  const bx = 310;
  const by = 196;
  const mx = 210;
  const px = mx;

  const lenPA = Math.hypot(px - ax, py - ay) / 20;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          线段垂直平分线（中垂线）：线上任意点到两端距离相等（PA = PB）！
        </text>

        {/* Perpendicular bisector line */}
        <line x1={mx} y1={46} x2={mx} y2={220} stroke="#e11d48" strokeWidth={2.5} strokeDasharray="6 4" />
        <rect x={mx} y={ay - 12} width={12} height={12} fill="none" stroke="#e11d48" strokeWidth={1.8} />

        {/* Segment AB */}
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#1e293b" strokeWidth={3.5} />
        <line x1={px} y1={py} x2={ax} y2={ay} stroke="#2563eb" strokeWidth={3} />
        <line x1={px} y1={py} x2={bx} y2={by} stroke="#16a34a" strokeWidth={3} />

        <circle cx={ax} cy={ay} r={5} fill="#1e293b" />
        <circle cx={bx} cy={by} r={5} fill="#1e293b" />
        <circle cx={mx} cy={ay} r={4.5} fill="#e11d48" />
        <circle cx={px} cy={py} r={7} fill="#e11d48" stroke="#ffffff" strokeWidth={2} />

        <text x={ax - 12} y={ay + 14} fontSize={13} fontWeight={900} fill="#1e293b">A</text>
        <text x={bx + 8} y={by + 14} fontSize={13} fontWeight={900} fill="#1e293b">B</text>
        <text x={mx} y={ay + 18} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">M(中点)</text>
        <text x={px + 12} y={py + 4} fontSize={13} fontWeight={900} fill="#be123c">P</text>

        <text x={(px + ax) / 2 - 22} y={(py + ay) / 2} fontSize={12.5} fontWeight={900} fill="#1d4ed8">{lenPA.toFixed(2)}</text>
        <text x={(px + bx) / 2 + 12} y={(py + by) / 2} fontSize={12.5} fontWeight={900} fill="#047857">{lenPA.toFixed(2)}</text>

        {/* Right summary */}
        <rect x={356} y={48} width={270} height={176} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={491} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">性质与判定互逆双定理</text>
        <text x={374} y={106} fontSize={13.5} fontWeight={900} fill="#047857">实时长度：PA = PB = {lenPA.toFixed(2)} cm</text>
        <text x={374} y={134} fontSize={12} fontWeight={700} fill="#1d4ed8">① 性质：点在中垂线上 ⇒ PA = PB</text>
        <text x={374} y={158} fontSize={12} fontWeight={700} fill="#047857">② 判定：PA = PB ⇒ 点在中垂线上</text>
        <rect x={372} y={172} width={238} height={42} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={491} y={191} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#be123c">⚠️ 易错：证一条直线是中垂线，必须</text>
        <text x={491} y={207} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#be123c">找【两个】到两端等距的点（两点定一线）！</text>

        <rect x={36} y={236} width={588} height={36} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={259} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          高频模型：见线段中垂线，立刻连结两端点转化为等腰线段，把折线周长拉成直边之和！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 700, color: '#be123c', flex: 1 }}>
          沿中垂线上下拖动点 P（观察 PA 与 PB 始终严格相等）：
          <input type="range" min={56} max={170} step={4} value={py} onChange={(e) => setPy(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
