'use client';

import React, { useState } from 'react';

export default function SampleEstimatePopG7Lab() {
  // Capture-recapture fish pond model:
  // Step 1: Mark M = 100 fish and release back into pond
  // Step 2: Catch n = 120 fish, observe m marked fish (adjustable 6..24)
  // Estimate N ≈ M * n / m
  const [markedInCatch, setMarkedInCatch] = useState<number>(10);
  const M = 100;
  const n = 120;
  const estTotal = Math.round((M * n) / markedInCatch);
  const pct = ((markedInCatch / n) * 100).toFixed(1);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          用样本百分比估计总体：经典“标记重捕法”估算池塘里有多少条鱼！
        </text>

        {/* Step 1 box */}
        <rect x={36} y={46} width={186} height={116} rx={12} fill="#eff6ff" stroke="#93c5fd" />
        <text x={129} y={70} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1d4ed8">① 初捕做记号</text>
        <text x={129} y={102} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1e3a8a">M = {M} 条</text>
        <text x={129} y={128} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#475569">全部打上红色记号</text>
        <text x={129} y={148} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#475569">放回池塘充分游匀</text>

        <text x={236} y={110} textAnchor="middle" fontSize={20} fontWeight={900} fill="#64748b">→</text>

        {/* Step 2 box */}
        <rect x={250} y={46} width={186} height={116} rx={12} fill="#fef3c7" stroke="#f59e0b" />
        <text x={343} y={70} textAnchor="middle" fontSize={13} fontWeight={800} fill="#b45309">② 随机重捕样本</text>
        <text x={343} y={98} textAnchor="middle" fontSize={15} fontWeight={900} fill="#92400e">共捞 n = {n} 条</text>
        <text x={343} y={124} textAnchor="middle" fontSize={14} fontWeight={800} fill="#be123c">带记号 m = {markedInCatch} 条</text>
        <text x={343} y={148} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">样本记号占比 ≈ {pct}%</text>

        <text x={450} y={110} textAnchor="middle" fontSize={20} fontWeight={900} fill="#64748b">→</text>

        {/* Step 3 box */}
        <rect x={464} y={46} width={160} height={116} rx={12} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
        <text x={544} y={70} textAnchor="middle" fontSize={13} fontWeight={800} fill="#15803d">③ 推算全塘鱼数</text>
        <text x={544} y={108} textAnchor="middle" fontSize={22} fontWeight={900} fill="#15803d">≈ {estTotal} 条</text>
        <text x={544} y={140} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#047857">记号鱼越少 ⇒ 鱼塘越大</text>

        {/* Formula & insight */}
        <rect x={36} y={180} width={588} height={88} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={330} y={208} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1e3a8a">
          核心比例方程：总体记号占比 ≈ 样本记号占比   ⇒   {M} / N ≈ {markedInCatch} / {n}
        </text>
        <text x={330} y={234} textAnchor="middle" fontSize={14} fontWeight={800} fill="#047857">
          解得：N ≈ ({M} × {n}) ÷ {markedInCatch} = {estTotal} 条
        </text>
        <text x={330} y={258} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#64748b">
          注意：结果是“估计值”，必须说“约为 {estTotal} 条”，绝不能说“恰好就是 {estTotal} 条”！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {[6, 8, 10, 12, 15, 20].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMarkedInCatch(m)}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: markedInCatch === m ? '#0284c7' : '#cbd5e1',
              background: markedInCatch === m ? '#0284c7' : '#ffffff',
              color: markedInCatch === m ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            重捕带记号 {m} 条
          </button>
        ))}
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          m = {markedInCatch}
          <input type="range" min={5} max={24} step={1} value={markedInCatch} onChange={(e) => setMarkedInCatch(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
