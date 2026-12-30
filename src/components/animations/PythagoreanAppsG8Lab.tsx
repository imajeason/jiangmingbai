'use client';

import React, { useState } from 'react';

export default function PythagoreanAppsG8Lab() {
  // Classic sliding ladder: length L = 10 m, initial foot = 6 m (height = 8 m)
  // Slide foot out to x = 6..9 -> new height = sqrt(100 - x^2)
  const [foot, setFoot] = useState<number>(8);
  const L = 10;
  const initFoot = 6;
  const initH = 8;
  const curH = Math.sqrt(L * L - foot * foot);
  const drop = initH - curH;

  // Map wall at x=120, floor at y=214, scale 16px/m
  const wx = 120;
  const fy = 214;
  const sc = 16;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          勾股定理经典“梯子下滑”模型：梯长 L = 10m 不变，梯脚外移多少 ≠ 梯顶下滑多少！
        </text>

        {/* Wall and floor */}
        <line x1={wx} y1={50} x2={wx} y2={fy} stroke="#334155" strokeWidth={4} />
        <line x1={wx} y1={fy} x2={316} y2={fy} stroke="#334155" strokeWidth={4} />
        <rect x={wx} y={fy - 12} width={12} height={12} fill="none" stroke="#334155" strokeWidth={1.6} />

        {/* Original ladder (dashed) */}
        <line x1={wx} y1={fy - initH * sc} x2={wx + initFoot * sc} y2={fy} stroke="#94a3b8" strokeWidth={2.5} strokeDasharray="5 4" />
        <text x={wx - 10} y={fy - initH * sc + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill="#64748b">原高 8m</text>

        {/* Current ladder */}
        <line x1={wx} y1={fy - curH * sc} x2={wx + foot * sc} y2={fy} stroke="#e11d48" strokeWidth={4} strokeLinecap="round" />
        <circle cx={wx} cy={fy - curH * sc} r={5} fill="#e11d48" />
        <circle cx={wx + foot * sc} cy={fy} r={5} fill="#2563eb" />

        <text x={wx - 10} y={fy - curH * sc + 4} textAnchor="end" fontSize={12} fontWeight={900} fill="#be123c">现高 {curH.toFixed(2)}m</text>
        <text x={wx + foot * sc} y={fy + 18} textAnchor="middle" fontSize={12} fontWeight={900} fill="#1d4ed8">梯脚 {foot}m</text>

        {/* Right calculation card */}
        <rect x={346} y={48} width={280} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={486} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">实时勾股计算对比</text>
        <text x={364} y={106} fontSize={12.5} fontWeight={700} fill="#334155">原状态：6² + 8² = 10²（梯脚 6m，高 8m）</text>
        <text x={364} y={134} fontSize={12.5} fontWeight={800} fill="#1d4ed8">梯脚外移：+{foot - initFoot} m（到 {foot} m）</text>
        <text x={364} y={162} fontSize={12.5} fontWeight={800} fill="#be123c">
          现高度：√(10² - {foot}²) = {curH.toFixed(2)} m
        </text>
        <rect x={362} y={178} width={248} height={38} rx={8} fill="#dcfce7" stroke="#16a34a" />
        <text x={486} y={202} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#15803d">
          梯顶下滑 = 8 - {curH.toFixed(2)} = {drop.toFixed(2)} m
        </text>

        <rect x={36} y={240} width={588} height={34} rx={8} fill="#fefce8" stroke="#fde047" />
        <text x={330} y={262} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#854d0e">
          高频陷阱：梯脚从 6m 移到 8m（外移 2m），梯顶恰好下滑 2m 只是巧合！试试拉到 9m！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        {[6, 7, 8, 9].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFoot(f)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: foot === f ? '#0284c7' : '#cbd5e1',
              background: foot === f ? '#0284c7' : '#ffffff',
              color: foot === f ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            梯脚 {f} m
          </button>
        ))}
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
          拖动梯脚 = {foot} m
          <input type="range" min={6} max={9.5} step={0.5} value={foot} onChange={(e) => setFoot(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
