'use client';

import React, { useState } from 'react';

function pt(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function slicePath(cx: number, cy: number, r: number, a1: number, a2: number) {
  const s = pt(cx, cy, r, a2);
  const e = pt(cx, cy, r, a1);
  const large = a2 - a1 > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${s.x} ${s.y} A ${r} ${r} 0 ${large} 0 ${e.x} ${e.y} Z`;
}

export default function DrawingPieChartsG7Lab() {
  const [pctA, setPctA] = useState<number>(45);
  const [pctB, setPctB] = useState<number>(35);
  const pctC = Math.max(5, 100 - pctA - pctB);
  const realA = pctA;
  const realB = 100 - realA - pctC;

  const degA = +(3.6 * realA).toFixed(1);
  const degB = +(3.6 * realB).toFixed(1);
  const degC = +(360 - degA - degB).toFixed(1);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          画扇形图核心换算：圆心角 = 360° × 百分比（三项之和恒等于 360°）
        </text>

        {/* Pie + outer degree ticks */}
        <circle cx={176} cy={156} r={92} fill="none" stroke="#cbd5e1" strokeDasharray="3 3" />
        <path d={slicePath(176, 156, 82, 0, degA)} fill="#3b82f6" stroke="#ffffff" strokeWidth={2} />
        <path d={slicePath(176, 156, 82, degA, degA + degB)} fill="#10b981" stroke="#ffffff" strokeWidth={2} />
        <path d={slicePath(176, 156, 82, degA + degB, 360)} fill="#f59e0b" stroke="#ffffff" strokeWidth={2} />
        <text x={176} y={58} textAnchor="middle" fontSize={11} fontWeight={800} fill="#64748b">0° / 360°</text>

        {/* Calculation table */}
        <rect x={300} y={48} width={324} height={156} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={462} y={74} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#1e293b">
          量角器画图数据表
        </text>

        <text x={320} y={108} fontSize={13.5} fontWeight={800} fill="#2563eb">
          ■ A 类：{realA}% × 360° = {degA}°
        </text>
        <text x={320} y={138} fontSize={13.5} fontWeight={800} fill="#059669">
          ■ B 类：{realB}% × 360° = {degB}°
        </text>
        <text x={320} y={168} fontSize={13.5} fontWeight={800} fill="#d97706">
          ■ C 类：{pctC}% × 360° = {degC}°
        </text>
        <line x1={316} y1={180} x2={608} y2={180} stroke="#e2e8f0" />
        <text x={462} y={198} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#1e293b">
          校验：100% 对应 {degA}° + {degB}° + {degC}° = 360° ✓
        </text>

        {/* Tip */}
        <rect x={300} y={216} width={324} height={50} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={462} y={238} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">
          画图技巧：1% 正好等于 3.6°！
        </text>
        <text x={462} y={256} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#475569">
          先画前两块，剩下最后一块自然就是 {degC}°，顺便验算误差！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#2563eb' }}>
          A 类占比 = {realA}%
          <input
            type="range"
            min={10}
            max={75}
            step={5}
            value={realA}
            onChange={(e) => {
              const v = Number(e.target.value);
              setPctA(v);
              if (v + pctB > 90) setPctB(90 - v);
            }}
          />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#059669' }}>
          B 类占比 = {realB}%
          <input
            type="range"
            min={10}
            max={Math.max(10, 90 - realA)}
            step={5}
            value={realB}
            onChange={(e) => setPctB(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}
