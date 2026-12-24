'use client';

import React, { useState } from 'react';

export default function PlotRationalsLineLab() {
  const [startPos, setStartPos] = useState<number>(-1.5);
  const [dist, setDist] = useState<number>(2.5);

  const leftTarget = Math.round((startPos - dist) * 10) / 10;
  const rightTarget = Math.round((startPos + dist) * 10) / 10;
  const xOf = (v: number) => 230 + v * 32; // -6..6 fits 38..422

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>起点 A 的坐标：{startPos}</div>
          <input type="range" min={-3} max={3} step={0.5} value={startPos} onChange={(e) => setStartPos(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>到点 A 的距离：{dist} 个单位</div>
          <input type="range" min={0.5} max={3} step={0.5} value={dist} onChange={(e) => setDist(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 460 132" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={20} y1={72} x2={438} y2={72} stroke="#0f172a" strokeWidth={2.2} />
          <polygon points="444,72 432,66 432,78" fill="#0f172a" />
          {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((t) => {
            const x = xOf(t);
            return (
              <g key={t}>
                <line x1={x} y1={66} x2={x} y2={78} stroke={t === 0 ? '#dc2626' : '#64748b'} strokeWidth={t === 0 ? 2.5 : 1.3} />
                <text x={x} y={96} textAnchor="middle" fontSize={11} fontWeight={t === 0 ? 800 : 500} fill={t === 0 ? '#dc2626' : '#475569'}>
                  {t}
                </text>
              </g>
            );
          })}

          {/* Jump arcs left & right */}
          <path
            d={`M ${xOf(startPos)} 68 Q ${(xOf(startPos) + xOf(leftTarget)) / 2} 22 ${xOf(leftTarget)} 68`}
            fill="none"
            stroke="#f59e0b"
            strokeWidth={2.5}
            strokeDasharray="4 3"
          />
          <path
            d={`M ${xOf(startPos)} 68 Q ${(xOf(startPos) + xOf(rightTarget)) / 2} 22 ${xOf(rightTarget)} 68`}
            fill="none"
            stroke="#10b981"
            strokeWidth={2.5}
            strokeDasharray="4 3"
          />

          <circle cx={xOf(startPos)} cy={72} r={7} fill="#2563eb" stroke="#fff" strokeWidth={2} />
          <circle cx={xOf(leftTarget)} cy={72} r={6.5} fill="#f59e0b" stroke="#fff" strokeWidth={2} />
          <circle cx={xOf(rightTarget)} cy={72} r={6.5} fill="#10b981" stroke="#fff" strokeWidth={2} />

          <text x={xOf(startPos)} y={118} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#1d4ed8">A({startPos})</text>
          <text x={xOf(leftTarget)} y={24} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#b45309">左：{leftTarget}</text>
          <text x={xOf(rightTarget)} y={24} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#047857">右：{rightTarget}</text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>分类讨论（常考压轴小陷阱）：</strong>在数轴上距离 A({startPos}) 为 {dist} 的点有 <strong>2 个</strong>：向左走是 <strong>{leftTarget}</strong>，向右走是 <strong>{rightTarget}</strong>！
      </div>
    </div>
  );
}
