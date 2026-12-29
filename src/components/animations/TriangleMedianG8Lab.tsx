'use client';

import React, { useState } from 'react';

export default function TriangleMedianG8Lab() {
  // Move top vertex A horizontally (ax from 110 to 330), base BC fixed from (90,210) to (330,210), midpoint D at (210,210)
  const [ax, setAx] = useState<number>(170);
  const ay = 68;
  const bx = 90;
  const by = 210;
  const cx = 330;
  const cy = 210;
  const dx = (bx + cx) / 2; // 210
  const dy = 210;

  const dist = (x1: number, y1: number, x2: number, y2: number) => Math.hypot(x2 - x1, y2 - y1) / 24;
  const ab = dist(ax, ay, bx, by);
  const ac = dist(ax, ay, cx, cy);
  const perimDiff = Math.abs(ab - ac);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          三角形的中线：无论顶点 A 怎么歪，中线 AD 永远把面积一分为二！
        </text>

        {/* Left & Right sub-triangles */}
        <polygon points={`${ax},${ay} ${bx},${by} ${dx},${dy}`} fill="rgba(59, 130, 246, 0.22)" stroke="#2563eb" strokeWidth={2} />
        <polygon points={`${ax},${ay} ${dx},${dy} ${cx},${cy}`} fill="rgba(16, 185, 129, 0.22)" stroke="#10b981" strokeWidth={2} />

        {/* Common altitude dashed line */}
        <line x1={ax} y1={ay} x2={ax} y2={by} stroke="#94a3b8" strokeDasharray="4 3" strokeWidth={1.6} />
        <text x={ax + 8} y={(ay + by) / 2} fontSize={11} fontWeight={700} fill="#64748b">同高 h</text>

        {/* Median AD */}
        <line x1={ax} y1={ay} x2={dx} y2={dy} stroke="#e11d48" strokeWidth={3} />
        <circle cx={dx} cy={dy} r={5.5} fill="#e11d48" />

        <text x={ax} y={ay - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1e293b">A</text>
        <text x={bx - 10} y={by + 14} fontSize={13} fontWeight={900} fill="#1d4ed8">B</text>
        <text x={cx + 8} y={cy + 14} fontSize={13} fontWeight={900} fill="#047857">C</text>
        <text x={dx} y={dy + 18} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#be123c">D(中点)</text>
        <text x={(bx + dx) / 2} y={by + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1d4ed8">BD = 5</text>
        <text x={(dx + cx) / 2} y={by + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill="#047857">CD = 5</text>

        {/* Right property panel */}
        <rect x={366} y={48} width={258} height={184} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={495} y={74} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">中线两大必考性质</text>

        <rect x={382} y={88} width={226} height={60} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={495} y={110} textAnchor="middle" fontSize={13} fontWeight={900} fill="#065f46">① 面积严格相等（1 : 1）</text>
        <text x={495} y={132} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">S△ABD = S△ACD = ½ S△ABC</text>

        <rect x={382} y={158} width={226} height={62} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={495} y={180} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#1d4ed8">② 两小三角形周长之差</text>
        <text x={495} y={200} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1e3a8a">
          |AB - AC| = |{ab.toFixed(1)} - {ac.toFixed(1)}| = {perimDiff.toFixed(1)}
        </text>

        <rect x={36} y={242} width={588} height={32} rx={8} fill="#fefce8" stroke="#fde047" />
        <text x={330} y={263} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#854d0e">
          等底（BD=CD）同高（h相同）⇒ 面积一定相等！三条中线的交点叫【重心】。
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 700, color: '#334155', flex: 1 }}>
          左右拖动顶点 A（观察两块面积始终相等，但周长差随 |AB-AC| 变化）：
          <input type="range" min={100} max={320} step={5} value={ax} onChange={(e) => setAx(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
